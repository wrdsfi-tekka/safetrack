export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      alerts: {
        Row: {
          acknowledged_by: string | null
          created_at: string
          device_id: string
          family_id: string | null
          geofence_id: string | null
          id: string
          kind: string
          message: string
          organization_id: string | null
          resolved_at: string | null
          status: string
          subject_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acknowledged_by?: string | null
          created_at?: string
          device_id: string
          family_id?: string | null
          geofence_id?: string | null
          id?: string
          kind: string
          message: string
          organization_id?: string | null
          resolved_at?: string | null
          status?: string
          subject_id: string
          updated_at?: string
        }
        Update: {
          acknowledged_by?: string | null
          created_at?: string
          device_id?: string
          family_id?: string | null
          geofence_id?: string | null
          id?: string
          kind?: string
          message?: string
          organization_id?: string | null
          resolved_at?: string | null
          status?: string
          subject_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "alerts_acknowledged_by_fkey"
            columns: ["acknowledged_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alerts_device_id_subject_id_fkey"
            columns: ["device_id", "subject_id"]
            isOneToOne: false
            referencedRelation: "devices"
            referencedColumns: ["id", "subject_id"]
          },
          {
            foreignKeyName: "alerts_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alerts_geofence_id_fkey"
            columns: ["geofence_id"]
            isOneToOne: false
            referencedRelation: "geofences"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alerts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alerts_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          entity_id: string | null
          entity_type: string
          family_id: string | null
          id: string
          organization_id: string | null
          request_id: string | null
          subject_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type: string
          family_id?: string | null
          id?: string
          organization_id?: string | null
          request_id?: string | null
          subject_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          family_id?: string | null
          id?: string
          organization_id?: string | null
          request_id?: string | null
          subject_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audit_logs_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audit_logs_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audit_logs_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      departments: {
        Row: {
          created_at: string
          id: string
          name: string
          organization_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          organization_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          organization_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "departments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      device_authorizations: {
        Row: {
          can_view_history: boolean
          consent_version: string
          consented_at: string
          created_at: string
          device_id: string
          expires_at: string | null
          grantee_id: string
          id: string
          revoked_at: string | null
          subject_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          can_view_history?: boolean
          consent_version: string
          consented_at: string
          created_at?: string
          device_id: string
          expires_at?: string | null
          grantee_id: string
          id?: string
          revoked_at?: string | null
          subject_id: string
          updated_at?: string
        }
        Update: {
          can_view_history?: boolean
          consent_version?: string
          consented_at?: string
          created_at?: string
          device_id?: string
          expires_at?: string | null
          grantee_id?: string
          id?: string
          revoked_at?: string | null
          subject_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "device_authorizations_device_id_subject_id_fkey"
            columns: ["device_id", "subject_id"]
            isOneToOne: false
            referencedRelation: "devices"
            referencedColumns: ["id", "subject_id"]
          },
          {
            foreignKeyName: "device_authorizations_grantee_id_fkey"
            columns: ["grantee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      devices: {
        Row: {
          battery_level: number | null
          created_at: string
          family_id: string | null
          id: string
          label: string
          last_checkin_at: string | null
          organization_id: string | null
          platform: string
          status: string
          subject_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          battery_level?: number | null
          created_at?: string
          family_id?: string | null
          id?: string
          label: string
          last_checkin_at?: string | null
          organization_id?: string | null
          platform: string
          status?: string
          subject_id: string
          updated_at?: string
        }
        Update: {
          battery_level?: number | null
          created_at?: string
          family_id?: string | null
          id?: string
          label?: string
          last_checkin_at?: string | null
          organization_id?: string | null
          platform?: string
          status?: string
          subject_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "devices_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "devices_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "devices_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      families: {
        Row: {
          created_at: string
          created_by: string
          id: string
          name: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          name: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          name?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "families_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      family_members: {
        Row: {
          accepted_at: string | null
          created_at: string
          expires_at: string | null
          family_id: string
          id: string
          relationship: string | null
          role: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          expires_at?: string | null
          family_id: string
          id?: string
          relationship?: string | null
          role?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          expires_at?: string | null
          family_id?: string
          id?: string
          relationship?: string | null
          role?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "family_members_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "family_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      geofence_events: {
        Row: {
          created_at: string
          device_id: string
          event_type: string
          geofence_id: string
          id: string
          recorded_at: string
          subject_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id: string
          event_type: string
          geofence_id: string
          id?: string
          recorded_at: string
          subject_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          device_id?: string
          event_type?: string
          geofence_id?: string
          id?: string
          recorded_at?: string
          subject_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "geofence_events_device_id_subject_id_fkey"
            columns: ["device_id", "subject_id"]
            isOneToOne: false
            referencedRelation: "devices"
            referencedColumns: ["id", "subject_id"]
          },
          {
            foreignKeyName: "geofence_events_geofence_id_fkey"
            columns: ["geofence_id"]
            isOneToOne: false
            referencedRelation: "geofences"
            referencedColumns: ["id"]
          },
        ]
      }
      geofences: {
        Row: {
          created_at: string
          enabled: boolean
          family_id: string | null
          id: string
          latitude: number
          longitude: number
          name: string
          organization_id: string | null
          radius_meters: number
          safe_place_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          family_id?: string | null
          id?: string
          latitude: number
          longitude: number
          name: string
          organization_id?: string | null
          radius_meters: number
          safe_place_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          family_id?: string | null
          id?: string
          latitude?: number
          longitude?: number
          name?: string
          organization_id?: string | null
          radius_meters?: number
          safe_place_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "geofences_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "geofences_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "geofences_safe_place_id_family_id_fkey"
            columns: ["safe_place_id", "family_id"]
            isOneToOne: false
            referencedRelation: "safe_places"
            referencedColumns: ["id", "family_id"]
          },
          {
            foreignKeyName: "geofences_safe_place_id_organization_id_fkey"
            columns: ["safe_place_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "safe_places"
            referencedColumns: ["id", "organization_id"]
          },
        ]
      }
      location_history: {
        Row: {
          accuracy: number | null
          altitude: number | null
          battery_level: number | null
          created_at: string
          device_id: string
          heading: number | null
          id: string
          latitude: number
          longitude: number
          recorded_at: string
          speed: number | null
          subject_id: string
          tracking_session_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accuracy?: number | null
          altitude?: number | null
          battery_level?: number | null
          created_at?: string
          device_id: string
          heading?: number | null
          id?: string
          latitude: number
          longitude: number
          recorded_at: string
          speed?: number | null
          subject_id: string
          tracking_session_id: string
          updated_at?: string
        }
        Update: {
          accuracy?: number | null
          altitude?: number | null
          battery_level?: number | null
          created_at?: string
          device_id?: string
          heading?: number | null
          id?: string
          latitude?: number
          longitude?: number
          recorded_at?: string
          speed?: number | null
          subject_id?: string
          tracking_session_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "location_history_device_id_subject_id_fkey"
            columns: ["device_id", "subject_id"]
            isOneToOne: false
            referencedRelation: "devices"
            referencedColumns: ["id", "subject_id"]
          },
          {
            foreignKeyName: "location_history_tracking_session_id_device_id_subject_id_fkey"
            columns: ["tracking_session_id", "device_id", "subject_id"]
            isOneToOne: false
            referencedRelation: "tracking_sessions"
            referencedColumns: ["id", "device_id", "subject_id"]
          },
        ]
      }
      locations: {
        Row: {
          accuracy: number | null
          altitude: number | null
          battery_level: number | null
          created_at: string
          device_id: string
          heading: number | null
          id: string
          latitude: number
          longitude: number
          recorded_at: string
          speed: number | null
          subject_id: string
          tracking_session_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accuracy?: number | null
          altitude?: number | null
          battery_level?: number | null
          created_at?: string
          device_id: string
          heading?: number | null
          id?: string
          latitude: number
          longitude: number
          recorded_at: string
          speed?: number | null
          subject_id: string
          tracking_session_id: string
          updated_at?: string
        }
        Update: {
          accuracy?: number | null
          altitude?: number | null
          battery_level?: number | null
          created_at?: string
          device_id?: string
          heading?: number | null
          id?: string
          latitude?: number
          longitude?: number
          recorded_at?: string
          speed?: number | null
          subject_id?: string
          tracking_session_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "locations_device_id_subject_id_fkey"
            columns: ["device_id", "subject_id"]
            isOneToOne: false
            referencedRelation: "devices"
            referencedColumns: ["id", "subject_id"]
          },
          {
            foreignKeyName: "locations_tracking_session_id_device_id_subject_id_fkey"
            columns: ["tracking_session_id", "device_id", "subject_id"]
            isOneToOne: false
            referencedRelation: "tracking_sessions"
            referencedColumns: ["id", "device_id", "subject_id"]
          },
        ]
      }
      notifications: {
        Row: {
          alert_id: string | null
          body: string
          created_at: string
          delivered_at: string | null
          id: string
          read_at: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alert_id?: string | null
          body: string
          created_at?: string
          delivered_at?: string | null
          id?: string
          read_at?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          alert_id?: string | null
          body?: string
          created_at?: string
          delivered_at?: string | null
          id?: string
          read_at?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_members: {
        Row: {
          accepted_at: string | null
          created_at: string
          expires_at: string | null
          id: string
          organization_id: string
          role: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          organization_id: string
          role?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          organization_id?: string
          role?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organization_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string
          created_by: string
          id: string
          name: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          name: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          name?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "organizations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          account_status: string
          avatar_url: string | null
          created_at: string
          display_name: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_status?: string
          avatar_url?: string | null
          created_at?: string
          display_name?: string
          id: string
          updated_at?: string
        }
        Update: {
          account_status?: string
          avatar_url?: string | null
          created_at?: string
          display_name?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      safe_places: {
        Row: {
          address: string | null
          created_at: string
          family_id: string | null
          id: string
          latitude: number
          longitude: number
          name: string
          organization_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          family_id?: string | null
          id?: string
          latitude: number
          longitude: number
          name: string
          organization_id?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          family_id?: string | null
          id?: string
          latitude?: number
          longitude?: number
          name?: string
          organization_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "safe_places_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "safe_places_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      team_members: {
        Row: {
          can_manage: boolean
          created_at: string
          id: string
          organization_id: string
          team_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          can_manage?: boolean
          created_at?: string
          id?: string
          organization_id: string
          team_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          can_manage?: boolean
          created_at?: string
          id?: string
          organization_id?: string
          team_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_members_organization_id_user_id_fkey"
            columns: ["organization_id", "user_id"]
            isOneToOne: false
            referencedRelation: "organization_members"
            referencedColumns: ["organization_id", "user_id"]
          },
          {
            foreignKeyName: "team_members_team_id_organization_id_fkey"
            columns: ["team_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id", "organization_id"]
          },
        ]
      }
      teams: {
        Row: {
          created_at: string
          department_id: string | null
          id: string
          name: string
          organization_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department_id?: string | null
          id?: string
          name: string
          organization_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          department_id?: string | null
          id?: string
          name?: string
          organization_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "teams_department_id_organization_id_fkey"
            columns: ["department_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "teams_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      tracking_sessions: {
        Row: {
          consent_authorization_id: string
          created_at: string
          device_id: string
          ended_at: string | null
          id: string
          started_at: string
          subject_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          consent_authorization_id: string
          created_at?: string
          device_id: string
          ended_at?: string | null
          id?: string
          started_at?: string
          subject_id: string
          updated_at?: string
        }
        Update: {
          consent_authorization_id?: string
          created_at?: string
          device_id?: string
          ended_at?: string | null
          id?: string
          started_at?: string
          subject_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tracking_sessions_consent_authorization_id_device_id_subje_fkey"
            columns: ["consent_authorization_id", "device_id", "subject_id"]
            isOneToOne: false
            referencedRelation: "device_authorizations"
            referencedColumns: ["id", "device_id", "subject_id"]
          },
          {
            foreignKeyName: "tracking_sessions_device_id_subject_id_fkey"
            columns: ["device_id", "subject_id"]
            isOneToOne: false
            referencedRelation: "devices"
            referencedColumns: ["id", "subject_id"]
          },
        ]
      }
      user_permissions: {
        Row: {
          created_at: string
          expires_at: string | null
          family_id: string | null
          granted_by: string
          id: string
          organization_id: string | null
          permission: string
          revoked_at: string | null
          team_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          family_id?: string | null
          granted_by: string
          id?: string
          organization_id?: string | null
          permission: string
          revoked_at?: string | null
          team_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          family_id?: string | null
          granted_by?: string
          id?: string
          organization_id?: string | null
          permission?: string
          revoked_at?: string | null
          team_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_permissions_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_permissions_granted_by_fkey"
            columns: ["granted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_permissions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_permissions_team_id_organization_id_fkey"
            columns: ["team_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "user_permissions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          assigned_by: string | null
          created_at: string
          expires_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_by?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          assigned_by?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      visit_checkins: {
        Row: {
          accuracy: number | null
          altitude: number | null
          battery_level: number | null
          created_at: string
          device_id: string
          heading: number | null
          id: string
          kind: string
          latitude: number
          longitude: number
          recorded_at: string
          speed: number | null
          subject_id: string
          updated_at: string
          visit_id: string
        }
        ComputedFields: never
        Insert: {
          accuracy?: number | null
          altitude?: number | null
          battery_level?: number | null
          created_at?: string
          device_id: string
          heading?: number | null
          id?: string
          kind: string
          latitude: number
          longitude: number
          recorded_at: string
          speed?: number | null
          subject_id: string
          updated_at?: string
          visit_id: string
        }
        Update: {
          accuracy?: number | null
          altitude?: number | null
          battery_level?: number | null
          created_at?: string
          device_id?: string
          heading?: number | null
          id?: string
          kind?: string
          latitude?: number
          longitude?: number
          recorded_at?: string
          speed?: number | null
          subject_id?: string
          updated_at?: string
          visit_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "visit_checkins_device_id_subject_id_fkey"
            columns: ["device_id", "subject_id"]
            isOneToOne: false
            referencedRelation: "devices"
            referencedColumns: ["id", "subject_id"]
          },
          {
            foreignKeyName: "visit_checkins_visit_id_fkey"
            columns: ["visit_id"]
            isOneToOne: false
            referencedRelation: "visits"
            referencedColumns: ["id"]
          },
        ]
      }
      visits: {
        Row: {
          client_name: string
          created_at: string
          id: string
          officer_id: string
          organization_id: string
          safe_place_id: string | null
          scheduled_at: string
          status: string
          team_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_name: string
          created_at?: string
          id?: string
          officer_id: string
          organization_id: string
          safe_place_id?: string | null
          scheduled_at: string
          status?: string
          team_id?: string | null
          updated_at?: string
        }
        Update: {
          client_name?: string
          created_at?: string
          id?: string
          officer_id?: string
          organization_id?: string
          safe_place_id?: string | null
          scheduled_at?: string
          status?: string
          team_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "visits_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "visits_organization_id_officer_id_fkey"
            columns: ["organization_id", "officer_id"]
            isOneToOne: false
            referencedRelation: "organization_members"
            referencedColumns: ["organization_id", "user_id"]
          },
          {
            foreignKeyName: "visits_safe_place_id_organization_id_fkey"
            columns: ["safe_place_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "safe_places"
            referencedColumns: ["id", "organization_id"]
          },
          {
            foreignKeyName: "visits_team_id_organization_id_fkey"
            columns: ["team_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id", "organization_id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      account_access: { Args: Record<PropertyKey, never>; Returns: Json }
      account_active: { Args: Record<PropertyKey, never>; Returns: boolean }
      can_device: { Args: { d: string; history?: boolean }; Returns: boolean }
      can_subject: {
        Args: { f: string; o: string; u: string }
        Returns: boolean
      }
      can_team: { Args: { o: string; t: string }; Returns: boolean }
      can_workspace: { Args: { f: string; o: string }; Returns: boolean }
      create_family: { Args: { p_name: string }; Returns: string }
      family_history_overview: {
        Args: { p_device: string; p_end: string; p_start: string }
        Returns: Json
      }
      family_owner: { Args: { f: string }; Returns: boolean }
      family_roster: {
        Args: { p_family: string }
        Returns: {
          accepted_at: string
          created_at: string
          display_name: string
          member_id: string
          relationship: string
          role: string
          status: string
          user_id: string
        }[]
      }
      grant_device_access: {
        Args: { p_device: string; p_grantee: string; p_history: boolean }
        Returns: string
      }
      history_distance: {
        Args: { lat1: number; lat2: number; lng1: number; lng2: number }
        Returns: number
      }
      in_family: { Args: { f: string }; Returns: boolean }
      invite_family_member: {
        Args: {
          p_email: string
          p_family: string
          p_relationship: string
          p_role: string
        }
        Returns: string
      }
      is_controlled_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      my_family_invitations: {
        Args: Record<PropertyKey, never>
        Returns: {
          family_id: string
          family_name: string
          invited_at: string
          member_id: string
          relationship: string
          role: string
        }[]
      }
      org_role: { Args: { o: string }; Returns: string }
      register_device: {
        Args: { p_family: string; p_label: string; p_platform: string }
        Returns: string
      }
      remove_family_member: { Args: { p_member: string }; Returns: undefined }
      respond_family_invitation: {
        Args: { p_accept: boolean; p_member: string }
        Returns: undefined
      }
      revoke_device_access: {
        Args: { p_authorization: string }
        Returns: undefined
      }
      update_family_member: {
        Args: { p_member: string; p_relationship: string; p_role: string }
        Returns: undefined
      }
      update_family_profile: {
        Args: { p_family: string; p_name: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "support" | "super_admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "support", "super_admin"],
    },
  },
} as const
