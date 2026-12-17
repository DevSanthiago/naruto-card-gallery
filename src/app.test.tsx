import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { App } from './app'
import { chakraModes } from './data/chakra-modes'

const getTrigger = (title: string) => screen.getByRole('button', { name: title })

const japaneseName = 'うずまきナルト'

const queryIntroSplash = () =>
  screen.queryByText(
    (_, element) => element?.textContent === japaneseName && element.tagName === 'P',
  )

const waitForIntroExit = () =>
  waitFor(
    () => {
      expect(queryIntroSplash()).not.toBeInTheDocument()
    },
    { timeout: 4000 },
  )

const skipIntro = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.keyboard('{Escape}')
  await waitForIntroExit()
}

const [firstMode, secondMode, thirdMode, lastMode] = chakraModes

describe('App', () => {
  it('abre a página com o primeiro modo expandido', () => {
    render(<App />)

    expect(getTrigger(firstMode.title)).toHaveAttribute('aria-expanded', 'true')
    expect(getTrigger(firstMode.title)).toHaveAttribute('aria-disabled', 'true')
    expect(getTrigger(secondMode.title)).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('region', { name: firstMode.title })).toBeVisible()
  })

  it('expande o card clicado e recolhe o anterior', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(getTrigger(thirdMode.title))

    expect(getTrigger(thirdMode.title)).toHaveAttribute('aria-expanded', 'true')
    expect(getTrigger(firstMode.title)).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText(thirdMode.description)).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: firstMode.title })).not.toBeInTheDocument()
  })

  it('abre com a vinheta e a encerra sozinha', async () => {
    render(<App />)

    expect(queryIntroSplash()).toBeInTheDocument()
    await waitForIntroExit()
  })

  it('pula a vinheta com uma tecla sem navegar entre os cards', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.keyboard('{ArrowRight}')

    await waitForIntroExit()
    expect(getTrigger(firstMode.title)).toHaveAttribute('aria-expanded', 'true')
  })

  it('navega entre os cards pelas setas e expande o card de destino', async () => {
    const user = userEvent.setup()
    render(<App />)
    await skipIntro(user)

    await user.tab()
    expect(getTrigger(firstMode.title)).toHaveFocus()

    await user.keyboard('{ArrowRight}')
    expect(getTrigger(secondMode.title)).toHaveFocus()
    expect(getTrigger(secondMode.title)).toHaveAttribute('aria-expanded', 'true')
    expect(getTrigger(firstMode.title)).toHaveAttribute('aria-expanded', 'false')

    await user.keyboard('{End}')
    expect(getTrigger(lastMode.title)).toHaveFocus()
    expect(getTrigger(lastMode.title)).toHaveAttribute('aria-expanded', 'true')

    await user.keyboard('{ArrowRight}')
    expect(getTrigger(firstMode.title)).toHaveFocus()
    expect(getTrigger(firstMode.title)).toHaveAttribute('aria-expanded', 'true')
  })

  it('navega pelas setas mesmo sem foco em um card', async () => {
    const user = userEvent.setup()
    render(<App />)
    await skipIntro(user)

    await user.keyboard('{ArrowRight}')
    expect(getTrigger(secondMode.title)).toHaveAttribute('aria-expanded', 'true')

    await user.keyboard('{ArrowLeft}{ArrowLeft}')
    expect(getTrigger(lastMode.title)).toHaveAttribute('aria-expanded', 'true')
  })

  it('descreve cada imagem com texto alternativo', () => {
    render(<App />)

    for (const mode of chakraModes) {
      expect(screen.getByAltText(mode.imageAlt)).toBeInTheDocument()
    }
  })
})
