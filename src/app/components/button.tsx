'use client' 

import { useState } from 'react'

interface buttonProps {
  conteudo: string
  onClick?: () => void
}

export default function ButtonPrimary({ conteudo, onClick }: buttonProps) {
  return (
    <button onClick={onClick} className='bg-bronze-400 p-3 text-carvao-700 font-cormorant cursor-pointer'>{conteudo}</button>
  )
}

export function ButtonSecundary({ conteudo, onClick }: buttonProps) {
  return (
    <button onClick={onClick} className='border border-white p-3 text-white font-cormorant cursor-pointer'>{conteudo}</button>
  )
}   