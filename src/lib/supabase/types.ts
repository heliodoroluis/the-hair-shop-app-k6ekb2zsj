// AVOID UPDATING THIS FILE DIRECTLY. It is automatically generated.
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: '13.0.5'
  }
  public: {
    Tables: {
      lh_site_configuracoes: {
        Row: {
          chave: string
          id: string
          updated_at: string
          valor: string
        }
        Insert: {
          chave: string
          id?: string
          updated_at?: string
          valor: string
        }
        Update: {
          chave?: string
          id?: string
          updated_at?: string
          valor?: string
        }
        Relationships: []
      }
      lh_site_contacto_mensagens: {
        Row: {
          consentimento_privacidade: boolean
          created_at: string
          email: string
          estado: string
          id: string
          mensagem: string
          nome: string
        }
        Insert: {
          consentimento_privacidade: boolean
          created_at?: string
          email: string
          estado?: string
          id?: string
          mensagem: string
          nome: string
        }
        Update: {
          consentimento_privacidade?: boolean
          created_at?: string
          email?: string
          estado?: string
          id?: string
          mensagem?: string
          nome?: string
        }
        Relationships: []
      }
      lh_site_mass_emails: {
        Row: {
          body: string
          created_at: string
          failure_count: number
          id: string
          recipient_count: number
          sent_by: string | null
          status: string
          subject: string
          success_count: number
        }
        Insert: {
          body: string
          created_at?: string
          failure_count?: number
          id?: string
          recipient_count?: number
          sent_by?: string | null
          status?: string
          subject: string
          success_count?: number
        }
        Update: {
          body?: string
          created_at?: string
          failure_count?: number
          id?: string
          recipient_count?: number
          sent_by?: string | null
          status?: string
          subject?: string
          success_count?: number
        }
        Relationships: []
      }
      lh_site_newsletter_feedback_saida: {
        Row: {
          created_at: string
          detalhe: string | null
          email: string
          id: string
          motivo: string
        }
        Insert: {
          created_at?: string
          detalhe?: string | null
          email: string
          id?: string
          motivo: string
        }
        Update: {
          created_at?: string
          detalhe?: string | null
          email?: string
          id?: string
          motivo?: string
        }
        Relationships: []
      }
      lh_site_newsletter_subscritores: {
        Row: {
          consentimento_privacidade: boolean
          created_at: string
          email: string
          estado: string
          id: string
          origem: string | null
        }
        Insert: {
          consentimento_privacidade: boolean
          created_at?: string
          email: string
          estado?: string
          id?: string
          origem?: string | null
        }
        Update: {
          consentimento_privacidade?: boolean
          created_at?: string
          email?: string
          estado?: string
          id?: string
          origem?: string | null
        }
        Relationships: []
      }
      posts_conteudo: {
        Row: {
          Angulo: string | null
          created_at: string
          data_publicacao: string | null
          episodio_num: number | null
          Expansivel: boolean | null
          Formato_sugerido: string | null
          id: number
          Ideia_Central: string | null
          Legenda_blog: string | null
          Legenda_FB: string | null
          legenda_IG: string | null
          Ligacao_tematica: string | null
          'prompt_imagem FB': string | null
          prompt_imagem_IG: string | null
          serie_id: string | null
          status: string | null
          tema_id: number | null
          tipo_pilar: string | null
          url_imagem_FB: string | null
          url_imagem_IG: string | null
        }
        Insert: {
          Angulo?: string | null
          created_at?: string
          data_publicacao?: string | null
          episodio_num?: number | null
          Expansivel?: boolean | null
          Formato_sugerido?: string | null
          id?: number
          Ideia_Central?: string | null
          Legenda_blog?: string | null
          Legenda_FB?: string | null
          legenda_IG?: string | null
          Ligacao_tematica?: string | null
          'prompt_imagem FB'?: string | null
          prompt_imagem_IG?: string | null
          serie_id?: string | null
          status?: string | null
          tema_id?: number | null
          tipo_pilar?: string | null
          url_imagem_FB?: string | null
          url_imagem_IG?: string | null
        }
        Update: {
          Angulo?: string | null
          created_at?: string
          data_publicacao?: string | null
          episodio_num?: number | null
          Expansivel?: boolean | null
          Formato_sugerido?: string | null
          id?: number
          Ideia_Central?: string | null
          Legenda_blog?: string | null
          Legenda_FB?: string | null
          legenda_IG?: string | null
          Ligacao_tematica?: string | null
          'prompt_imagem FB'?: string | null
          prompt_imagem_IG?: string | null
          serie_id?: string | null
          status?: string | null
          tema_id?: number | null
          tipo_pilar?: string | null
          url_imagem_FB?: string | null
          url_imagem_IG?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'posts_conteudo_tema_id_fkey'
            columns: ['tema_id']
            isOneToOne: false
            referencedRelation: 'temas_semanais'
            referencedColumns: ['id']
          },
        ]
      }
      products: {
        Row: {
          Artigo: string
          'Body (HTML)': string | null
          created_at: string | null
          Dor_UX: string | null
          Familia_UX: string | null
          'Image Src': string | null
          pilar: string | null
          'Proposta de Valor': string | null
          Solucao_UX: string | null
          Status: string | null
          Sugestao: string | null
          Tags: string | null
          Title: string | null
          Type: string | null
          'Variant Barcode': string | null
          'Variant Compare At Price': number | null
          'Variant Image': string | null
          'Variant Inventory Qty': number | null
          'Variant Price': number | null
        }
        Insert: {
          Artigo: string
          'Body (HTML)'?: string | null
          created_at?: string | null
          Dor_UX?: string | null
          Familia_UX?: string | null
          'Image Src'?: string | null
          pilar?: string | null
          'Proposta de Valor'?: string | null
          Solucao_UX?: string | null
          Status?: string | null
          Sugestao?: string | null
          Tags?: string | null
          Title?: string | null
          Type?: string | null
          'Variant Barcode'?: string | null
          'Variant Compare At Price'?: number | null
          'Variant Image'?: string | null
          'Variant Inventory Qty'?: number | null
          'Variant Price'?: number | null
        }
        Update: {
          Artigo?: string
          'Body (HTML)'?: string | null
          created_at?: string | null
          Dor_UX?: string | null
          Familia_UX?: string | null
          'Image Src'?: string | null
          pilar?: string | null
          'Proposta de Valor'?: string | null
          Solucao_UX?: string | null
          Status?: string | null
          Sugestao?: string | null
          Tags?: string | null
          Title?: string | null
          Type?: string | null
          'Variant Barcode'?: string | null
          'Variant Compare At Price'?: number | null
          'Variant Image'?: string | null
          'Variant Inventory Qty'?: number | null
          'Variant Price'?: number | null
        }
        Relationships: []
      }
      temas_semanais: {
        Row: {
          artigo_corpo: string | null
          artigo_status: string | null
          artigo_titulo: string | null
          artigo_url: string | null
          conceito_resumo: string | null
          created_at: string
          data_inicio: string | null
          id: number
          Newsletter_corpo: string | null
          newsletter_scheduled_at: string | null
          newsletter_sent_at: string | null
          Newsletter_status: string | null
          Newsletter_titulo: string | null
          status: string | null
          tipo_pilar: string | null
          titulo: string | null
        }
        Insert: {
          artigo_corpo?: string | null
          artigo_status?: string | null
          artigo_titulo?: string | null
          artigo_url?: string | null
          conceito_resumo?: string | null
          created_at?: string
          data_inicio?: string | null
          id?: number
          Newsletter_corpo?: string | null
          newsletter_scheduled_at?: string | null
          newsletter_sent_at?: string | null
          Newsletter_status?: string | null
          Newsletter_titulo?: string | null
          status?: string | null
          tipo_pilar?: string | null
          titulo?: string | null
        }
        Update: {
          artigo_corpo?: string | null
          artigo_status?: string | null
          artigo_titulo?: string | null
          artigo_url?: string | null
          conceito_resumo?: string | null
          created_at?: string
          data_inicio?: string | null
          id?: number
          Newsletter_corpo?: string | null
          newsletter_scheduled_at?: string | null
          newsletter_sent_at?: string | null
          Newsletter_status?: string | null
          Newsletter_titulo?: string | null
          status?: string | null
          tipo_pilar?: string | null
          titulo?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      match_documents: {
        Args: { filter?: Json; match_count?: number; query_embedding: string }
        Returns: {
          content: string
          id: number
          metadata: Json
          similarity: number
        }[]
      }
      process_unsubscribe: {
        Args: { p_detalhe: string; p_email: string; p_motivo: string }
        Returns: Json
      }
      subscribe_newsletter: {
        Args: { p_consentimento: boolean; p_email: string; p_origem: string }
        Returns: Json
      }
      verify_newsletter_email: { Args: { p_email: string }; Returns: boolean }
    }
    Enums: {
      'Tipos de Despesa':
        | 'alimentação'
        | 'saúde'
        | 'educação'
        | 'lazer'
        | 'Casa'
        | 'despesas pessoais'
        | 'despesas extra'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema['Enums']
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema['CompositeTypes']
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      'Tipos de Despesa': [
        'alimentação',
        'saúde',
        'educação',
        'lazer',
        'Casa',
        'despesas pessoais',
        'despesas extra',
      ],
    },
  },
} as const

// ====== DATABASE EXTENDED CONTEXT (auto-generated) ======
// This section contains actual PostgreSQL column types, constraints, RLS policies,
// functions, triggers, indexes and materialized views not present in the type definitions above.
// IMPORTANT: The TypeScript types above map UUID, TEXT, VARCHAR all to "string".
// Use the COLUMN TYPES section below to know the real PostgreSQL type for each column.
// Always use the correct PostgreSQL type when writing SQL migrations.

// --- COLUMN TYPES (actual PostgreSQL types) ---
// Use this to know the real database type when writing migrations.
// "string" in TypeScript types above may be uuid, text, varchar, timestamptz, etc.
// Table: lh_site_configuracoes
//   id: uuid (not null, default: gen_random_uuid())
//   chave: text (not null)
//   valor: text (not null)
//   updated_at: timestamp with time zone (not null, default: now())
// Table: lh_site_contacto_mensagens
//   id: uuid (not null, default: gen_random_uuid())
//   nome: text (not null)
//   email: text (not null)
//   mensagem: text (not null)
//   created_at: timestamp with time zone (not null, default: now())
//   consentimento_privacidade: boolean (not null)
//   estado: text (not null, default: 'novo'::text)
// Table: lh_site_mass_emails
//   id: uuid (not null, default: gen_random_uuid())
//   subject: text (not null)
//   body: text (not null)
//   recipient_count: integer (not null, default: 0)
//   success_count: integer (not null, default: 0)
//   failure_count: integer (not null, default: 0)
//   status: text (not null, default: 'pending'::text)
//   sent_by: uuid (nullable)
//   created_at: timestamp with time zone (not null, default: now())
// Table: lh_site_newsletter_feedback_saida
//   id: uuid (not null, default: gen_random_uuid())
//   email: text (not null)
//   motivo: text (not null)
//   detalhe: text (nullable)
//   created_at: timestamp with time zone (not null, default: now())
// Table: lh_site_newsletter_subscritores
//   id: uuid (not null, default: gen_random_uuid())
//   email: text (not null)
//   created_at: timestamp with time zone (not null, default: now())
//   consentimento_privacidade: boolean (not null)
//   origem: text (nullable)
//   estado: text (not null, default: 'ativo'::text)
// Table: posts_conteudo
//   id: bigint (not null)
//   created_at: timestamp with time zone (not null, default: now())
//   tipo_pilar: text (nullable)
//   data_publicacao: date (nullable)
//   legenda_IG: text (nullable)
//   prompt_imagem_IG: text (nullable)
//   url_imagem_IG: text (nullable)
//   status: text (nullable, default: 'rascunho'::text)
//   tema_id: bigint (nullable)
//   prompt_imagem FB: text (nullable)
//   url_imagem_FB: text (nullable)
//   Legenda_FB: text (nullable)
//   Ideia_Central: text (nullable)
//   Angulo: text (nullable)
//   Ligacao_tematica: text (nullable)
//   Expansivel: boolean (nullable, default: true)
//   Formato_sugerido: text (nullable)
//   Legenda_blog: text (nullable)
//   episodio_num: numeric (nullable)
//   serie_id: text (nullable)
// Table: products
//   Artigo: text (not null)
//   Title: text (nullable)
//   Body (HTML): text (nullable)
//   Type: text (nullable)
//   Tags: text (nullable)
//   Variant Inventory Qty: integer (nullable, default: 0)
//   Variant Price: numeric (nullable, default: 0.00)
//   Variant Compare At Price: numeric (nullable)
//   Variant Barcode: text (nullable)
//   Image Src: text (nullable)
//   Variant Image: text (nullable)
//   Status: text (nullable, default: 'active'::text)
//   Sugestao: text (nullable)
//   Familia_UX: text (nullable)
//   Dor_UX: text (nullable)
//   Solucao_UX: text (nullable)
//   Proposta de Valor: text (nullable)
//   created_at: timestamp without time zone (nullable, default: now())
//   pilar: text (nullable)
// Table: temas_semanais
//   id: bigint (not null)
//   created_at: timestamp with time zone (not null, default: now())
//   titulo: text (nullable)
//   conceito_resumo: text (nullable)
//   data_inicio: date (nullable)
//   status: text (nullable)
//   Newsletter_titulo: text (nullable)
//   Newsletter_corpo: text (nullable)
//   Newsletter_status: text (nullable)
//   newsletter_scheduled_at: date (nullable)
//   newsletter_sent_at: date (nullable)
//   artigo_titulo: text (nullable)
//   artigo_corpo: text (nullable)
//   artigo_status: text (nullable, default: 'Rascunho'::text)
//   artigo_url: text (nullable)
//   tipo_pilar: text (nullable)

// --- CONSTRAINTS ---
// Table: lh_site_configuracoes
//   UNIQUE lh_site_configuracoes_chave_key: UNIQUE (chave)
//   PRIMARY KEY lh_site_configuracoes_pkey: PRIMARY KEY (id)
// Table: lh_site_contacto_mensagens
//   PRIMARY KEY lh_site_contacto_mensagens_pkey: PRIMARY KEY (id)
// Table: lh_site_mass_emails
//   PRIMARY KEY lh_site_mass_emails_pkey: PRIMARY KEY (id)
//   FOREIGN KEY lh_site_mass_emails_sent_by_fkey: FOREIGN KEY (sent_by) REFERENCES auth.users(id)
// Table: lh_site_newsletter_feedback_saida
//   PRIMARY KEY lh_site_newsletter_feedback_saida_pkey: PRIMARY KEY (id)
// Table: lh_site_newsletter_subscritores
//   UNIQUE lh_site_newsletter_subscritores_email_key: UNIQUE (email)
//   PRIMARY KEY lh_site_newsletter_subscritores_pkey: PRIMARY KEY (id)
// Table: posts_conteudo
//   PRIMARY KEY posts_conteudo_pkey: PRIMARY KEY (id)
//   FOREIGN KEY posts_conteudo_tema_id_fkey: FOREIGN KEY (tema_id) REFERENCES temas_semanais(id)
//   CHECK status_valores_permitidos: CHECK ((status = ANY (ARRAY['Rascunho'::text, 'Pronto'::text, 'Agendado'::text, 'Publicado'::text, 'Erro'::text])))
// Table: products
//   PRIMARY KEY products_pkey: PRIMARY KEY ("Artigo")
// Table: temas_semanais
//   CHECK status_tema_valores: CHECK ((status = ANY (ARRAY['Ideia'::text, 'Em Produção'::text, 'Concluído'::text, 'Pausado'::text])))
//   PRIMARY KEY temas_semanais_pkey: PRIMARY KEY (id)

// --- ROW LEVEL SECURITY POLICIES ---
// Table: lh_site_configuracoes
//   Policy "Allow anon and auth read configs" (SELECT, PERMISSIVE) roles={anon,authenticated}
//     USING: true
//   Policy "Allow auth insert configs" (INSERT, PERMISSIVE) roles={authenticated}
//     WITH CHECK: true
//   Policy "Allow auth update configs" (UPDATE, PERMISSIVE) roles={authenticated}
//     USING: true
//     WITH CHECK: true
// Table: lh_site_contacto_mensagens
//   Policy "Allow auth select on contacto" (SELECT, PERMISSIVE) roles={authenticated}
//     USING: true
//   Policy "Allow public inserts on contacto" (INSERT, PERMISSIVE) roles={anon,authenticated}
//     WITH CHECK: true
// Table: lh_site_mass_emails
//   Policy "Allow auth all on mass_emails" (ALL, PERMISSIVE) roles={authenticated}
//     USING: true
//     WITH CHECK: true
// Table: lh_site_newsletter_feedback_saida
//   Policy "Allow auth insert on feedback" (INSERT, PERMISSIVE) roles={authenticated}
//     WITH CHECK: true
//   Policy "Allow auth select on feedback" (SELECT, PERMISSIVE) roles={authenticated}
//     USING: true
// Table: lh_site_newsletter_subscritores
//   Policy "Allow anon select on newsletter" (SELECT, PERMISSIVE) roles={anon}
//     USING: true
//   Policy "Allow auth select on newsletter" (SELECT, PERMISSIVE) roles={authenticated}
//     USING: true
//   Policy "Allow public inserts on newsletter" (INSERT, PERMISSIVE) roles={anon,authenticated}
//     WITH CHECK: true
// Table: posts_conteudo
//   Policy "Allow anon read posts" (SELECT, PERMISSIVE) roles={anon}
//     USING: true
//   Policy "authenticated_all_posts" (ALL, PERMISSIVE) roles={authenticated}
//     USING: true
//     WITH CHECK: true
// Table: products
//   Policy "Allow public read on products" (SELECT, PERMISSIVE) roles={public}
//     USING: true
// Table: temas_semanais
//   Policy "Allow anon read public articles" (SELECT, PERMISSIVE) roles={anon}
//     USING: (artigo_status = 'Publicado'::text)
//   Policy "authenticated_all_temas" (ALL, PERMISSIVE) roles={authenticated}
//     USING: true
//     WITH CHECK: true

// --- DATABASE FUNCTIONS ---
// FUNCTION match_documents(vector, integer, jsonb)
//   CREATE OR REPLACE FUNCTION public.match_documents(query_embedding vector, match_count integer DEFAULT NULL::integer, filter jsonb DEFAULT '{}'::jsonb)
//    RETURNS TABLE(id bigint, content text, metadata jsonb, similarity double precision)
//    LANGUAGE plpgsql
//   AS $function$
//   #variable_conflict use_column
//   begin
//     return query
//     select
//       id,
//       content,
//       metadata,
//       1 - (documents.embedding <=> query_embedding) as similarity
//     from documents
//     where metadata @> filter
//     order by documents.embedding <=> query_embedding
//     limit match_count;
//   end;
//   $function$
//
// FUNCTION process_unsubscribe(text, text, text)
//   CREATE OR REPLACE FUNCTION public.process_unsubscribe(p_email text, p_motivo text, p_detalhe text)
//    RETURNS jsonb
//    LANGUAGE plpgsql
//    SECURITY DEFINER
//   AS $function$
//   BEGIN
//     -- Insert feedback record
//     INSERT INTO public.lh_site_newsletter_feedback_saida (email, motivo, detalhe)
//     VALUES (p_email, p_motivo, p_detalhe);
//
//     -- Delete subscriber from active list
//     DELETE FROM public.lh_site_newsletter_subscritores WHERE email = p_email;
//
//     RETURN jsonb_build_object('status', 'success');
//   END;
//   $function$
//
// FUNCTION subscribe_newsletter(text, boolean, text)
//   CREATE OR REPLACE FUNCTION public.subscribe_newsletter(p_email text, p_consentimento boolean, p_origem text)
//    RETURNS jsonb
//    LANGUAGE plpgsql
//    SECURITY DEFINER
//   AS $function$
//   DECLARE
//     v_exists boolean;
//   BEGIN
//     SELECT EXISTS(
//       SELECT 1 FROM public.lh_site_newsletter_subscritores WHERE email = p_email
//     ) INTO v_exists;
//
//     IF v_exists THEN
//       RETURN jsonb_build_object('status', 'exists');
//     ELSE
//       INSERT INTO public.lh_site_newsletter_subscritores (email, consentimento_privacidade, origem, estado)
//       VALUES (p_email, p_consentimento, p_origem, 'ativo');
//       RETURN jsonb_build_object('status', 'inserted');
//     END IF;
//   END;
//   $function$
//
// FUNCTION update_updated_at_column()
//   CREATE OR REPLACE FUNCTION public.update_updated_at_column()
//    RETURNS trigger
//    LANGUAGE plpgsql
//   AS $function$
//   BEGIN
//     NEW.updated_at = NOW();
//     RETURN NEW;
//   END;
//   $function$
//
// FUNCTION verify_newsletter_email(text)
//   CREATE OR REPLACE FUNCTION public.verify_newsletter_email(p_email text)
//    RETURNS boolean
//    LANGUAGE plpgsql
//    SECURITY DEFINER
//   AS $function$
//   BEGIN
//     RETURN EXISTS(
//       SELECT 1 FROM public.lh_site_newsletter_subscritores
//       WHERE email = p_email AND estado = 'ativo'
//     );
//   END;
//   $function$
//

// --- INDEXES ---
// Table: lh_site_configuracoes
//   CREATE UNIQUE INDEX lh_site_configuracoes_chave_key ON public.lh_site_configuracoes USING btree (chave)
// Table: lh_site_newsletter_subscritores
//   CREATE UNIQUE INDEX lh_site_newsletter_subscritores_email_key ON public.lh_site_newsletter_subscritores USING btree (email)
// Table: products
//   CREATE INDEX idx_dor_ux ON public.products USING btree ("Dor_UX")
//   CREATE INDEX idx_familia_ux ON public.products USING btree ("Familia_UX")
//   CREATE INDEX idx_pilar ON public.products USING btree (pilar)
//   CREATE INDEX idx_status ON public.products USING btree ("Status")
//   CREATE INDEX idx_tags ON public.products USING btree ("Tags")
//   CREATE INDEX idx_type ON public.products USING btree ("Type")
