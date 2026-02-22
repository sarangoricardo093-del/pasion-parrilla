import { supabaseAdmin } from '@/lib/supabase'
import { NextResponse } from 'next/server'

type Props = { params: Promise<{ id: string }> }

export async function PUT(req: Request, { params }: Props) {
  const { id } = await params
  const body = await req.json()
  const { data, error } = await supabaseAdmin
    .from('productos')
    .update(body)
    .eq('id', id)
    .select()
  if (error) return NextResponse.json({ error }, { status: 500 })
  return NextResponse.json(data[0])
}

export async function DELETE(req: Request, { params }: Props) {
  const { id } = await params
  const { error } = await supabaseAdmin
    .from('productos')
    .delete()
    .eq('id', id)
  if (error) return NextResponse.json({ error }, { status: 500 })
  return NextResponse.json({ success: true })
}