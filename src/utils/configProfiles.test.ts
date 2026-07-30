import { beforeEach, describe, expect, it } from 'vitest'
import { applyProfile, deleteProfile, listProfiles, saveProfile } from './configProfiles'

describe('configProfiles', () => {
  beforeEach(() => localStorage.clear())

  it('retorna lista vazia quando não há perfis', () => {
    expect(listProfiles()).toEqual([])
  })

  it('retorna lista vazia quando o storage está corrompido, em vez de lançar', () => {
    localStorage.setItem('opsphere-config-profiles', '{json inválido')
    expect(listProfiles()).toEqual([])
  })

  it('salva só as chaves de preferência conhecidas', () => {
    localStorage.setItem('opsphere-theme', JSON.stringify('light'))
    localStorage.setItem('opsphere-tickets', JSON.stringify(['dado de domínio']))

    saveProfile('meu-perfil')

    const [profile] = listProfiles()
    expect(profile.name).toBe('meu-perfil')
    expect(profile.data).toHaveProperty('opsphere-theme', 'light')
    // Dados de domínio não são preferência de UI e não devem entrar no perfil.
    expect(profile.data).not.toHaveProperty('opsphere-tickets')
  })

  it('sobrescreve um perfil de mesmo nome em vez de duplicar', () => {
    localStorage.setItem('opsphere-theme', JSON.stringify('dark'))
    saveProfile('p')
    localStorage.setItem('opsphere-theme', JSON.stringify('light'))
    saveProfile('p')

    const profiles = listProfiles()
    expect(profiles).toHaveLength(1)
    expect(profiles[0].data['opsphere-theme']).toBe('light')
  })

  it('aplica um perfil restaurando as preferências salvas', () => {
    localStorage.setItem('opsphere-theme', JSON.stringify('dark'))
    saveProfile('escuro')
    localStorage.setItem('opsphere-theme', JSON.stringify('light'))

    applyProfile('escuro')

    expect(localStorage.getItem('opsphere-theme')).toBe('"dark"')
  })

  it('aplicar um perfil inexistente é uma operação silenciosa', () => {
    localStorage.setItem('opsphere-theme', JSON.stringify('light'))
    expect(() => applyProfile('não-existe')).not.toThrow()
    expect(localStorage.getItem('opsphere-theme')).toBe('"light"')
  })

  it('remove o perfil pelo nome preservando os demais', () => {
    localStorage.setItem('opsphere-theme', JSON.stringify('dark'))
    saveProfile('a')
    saveProfile('b')

    deleteProfile('a')

    expect(listProfiles().map(p => p.name)).toEqual(['b'])
  })
})
