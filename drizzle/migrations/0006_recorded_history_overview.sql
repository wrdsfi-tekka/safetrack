CREATE OR REPLACE FUNCTION public.history_distance(lat1 double precision, lng1 double precision, lat2 double precision, lng2 double precision) RETURNS double precision LANGUAGE sql IMMUTABLE STRICT SET search_path = public AS $$ SELECT 12742000 * asin(sqrt(least(1.0, power(sin(radians(lat2-lat1)/2),2) + cos(radians(lat1))*cos(radians(lat2))*power(sin(radians(lng2-lng1)/2),2)))) $$;
REVOKE ALL ON FUNCTION public.history_distance(double precision,double precision,double precision,double precision) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.history_distance(double precision,double precision,double precision,double precision) TO authenticated,service_role;
CREATE OR REPLACE FUNCTION public.family_history_overview(p_device uuid,p_start timestamptz,p_end timestamptz) RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY INVOKER SET search_path = public AS $$
DECLARE result jsonb;
BEGIN
IF p_start IS NULL OR p_end IS NULL OR p_end <= p_start OR p_end-p_start > interval '25 hours' THEN RAISE EXCEPTION 'Choose a time range of at most one local day'; END IF;
IF NOT public.account_active() OR NOT public.can_device(p_device,true) THEN RAISE EXCEPTION 'History sharing permission is required'; END IF;
WITH raw AS (
 SELECT id,latitude,longitude,accuracy,recorded_at,tracking_session_id,
 lag(latitude) OVER w AS prev_lat,lag(longitude) OVER w AS prev_lng,lag(accuracy) OVER w AS prev_accuracy,lag(recorded_at) OVER w AS prev_time,lag(tracking_session_id) OVER w AS prev_session,row_number() OVER w AS rn,count(*) OVER () AS total
 FROM public.location_history WHERE device_id=p_device AND recorded_at>=p_start AND recorded_at<p_end WINDOW w AS (ORDER BY recorded_at)
), measured AS (
 SELECT *,extract(epoch FROM recorded_at-prev_time) AS seconds,public.history_distance(prev_lat,prev_lng,latitude,longitude) AS meters,
 coalesce(prev_session=tracking_session_id AND recorded_at-prev_time <= interval '10 minutes',false) AS connected FROM raw
), classified AS (
 SELECT *,CASE WHEN NOT connected OR accuracy IS NULL OR prev_accuracy IS NULL OR accuracy>50 OR prev_accuracy>50 THEN 'unknown' WHEN meters>greatest(25,accuracy+prev_accuracy) THEN 'moving' WHEN meters<=50 THEN 'stay' ELSE 'unknown' END AS state,
 sum(CASE WHEN connected THEN 0 ELSE 1 END) OVER (ORDER BY recorded_at) AS segment FROM measured
), boundaries AS (
 SELECT *,CASE WHEN state=lag(state) OVER (ORDER BY recorded_at) AND segment=lag(segment) OVER (ORDER BY recorded_at) THEN 0 ELSE 1 END AS boundary FROM classified
), grouped AS (
 SELECT *,sum(boundary) OVER (ORDER BY recorded_at) AS grp FROM boundaries
), dwell AS (
 SELECT min(prev_time) AS started_at,max(recorded_at) AS ended_at,(array_agg(prev_lat ORDER BY recorded_at))[1] AS latitude,(array_agg(prev_lng ORDER BY recorded_at))[1] AS longitude,max(greatest(accuracy,prev_accuracy)) AS accuracy,count(*)+1 AS point_count
 FROM grouped WHERE state='stay' GROUP BY grp HAVING sum(seconds)>=300
)
SELECT jsonb_build_object(
 'count',coalesce((SELECT max(total) FROM raw),0),
 'distance_meters',coalesce((SELECT sum(meters) FROM classified WHERE state='moving'),0),
 'movement_seconds',coalesce((SELECT sum(seconds) FROM classified WHERE state='moving'),0),
 'unknown_seconds',coalesce((SELECT sum(seconds) FROM classified WHERE state='unknown'),0),
 'route',coalesce((SELECT jsonb_agg(jsonb_build_object('id',id,'latitude',latitude,'longitude',longitude,'accuracy',accuracy,'recorded_at',recorded_at,'segment',segment) ORDER BY recorded_at) FROM classified WHERE mod(rn-1,greatest(1,ceil(total/600.0)::bigint))=0 OR rn=total),'[]'::jsonb),
 'dwells',coalesce((SELECT jsonb_agg(to_jsonb(dwell) ORDER BY started_at) FROM dwell),'[]'::jsonb)
) INTO result;
RETURN result;
END $$;
REVOKE ALL ON FUNCTION public.family_history_overview(uuid,timestamptz,timestamptz) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.family_history_overview(uuid,timestamptz,timestamptz) TO authenticated,service_role;
COMMENT ON FUNCTION public.family_history_overview(uuid,timestamptz,timestamptz) IS 'Invoker RLS and history consent enforced. GPS distance and duration estimates exclude uncertain intervals and gaps over ten minutes; inferred consecutive stays require five minutes, <=50m displacement and <=50m accuracy. Route retains only actual points, capped at 601.';