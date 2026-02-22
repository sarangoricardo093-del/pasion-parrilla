import { supabaseAdmin } from '@/lib/supabase'
import { NextResponse } from 'next/server'

export async function GET() {
  const { data, error } = await supabaseAdmin
    .from('categorias')
    .select('*')
    .order('orden')
  if (error) return NextResponse.json({ error }, { status: 500 })
  return NextResponse.json(data)
}