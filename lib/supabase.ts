
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';

const supabaseUrl = 'https://prkvvatidwsmmnqwfrpk.supabase.co';
const supabaseAnonKey = 'sb_publishable_cmnVv9vgKdXSW20t5omGkQ_gAZF_qHZ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Upload de imagem para o bucket 'avatars'
 * IMPORTANTE: No painel do Supabase, crie um bucket chamado 'avatars' 
 * e marque a opção 'Public' para que as fotos fiquem visíveis.
 */
export async function uploadAvatar(file: File): Promise<string | null> {
  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random()}.${fileExt}`;
  const filePath = `student-photos/${fileName}`;

  const { error: uploadError, data } = await supabase.storage
    .from('avatars')
    .upload(filePath, file);

  if (uploadError) {
    console.error('Erro no upload:', uploadError);
    return null;
  }

  const { data: { publicUrl } } = supabase.storage
    .from('avatars')
    .getPublicUrl(filePath);

  return publicUrl;
}

/* 
SCRIPT SQL ADICIONAL (Rode no Editor SQL do Supabase):

-- Ativar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Criar buckets de storage se não existirem (feito via UI geralmente)
-- Mas você deve configurar as Policies de STORAGE para "Public" ou 
-- "Authenticated" para permitir o upload.
*/
