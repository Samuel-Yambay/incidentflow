import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import FormularioIncidencia from './FormularioIncidencia'

describe('CP-FE-05 formulario de incidencia (RN1, RN2, usabilidad)', () => {
  it('sin título muestra el error, marca el campo, le da el foco y NO envía', async () => {
    const alEnviar = vi.fn()
    const usuario = userEvent.setup()
    render(<FormularioIncidencia alEnviar={alEnviar} />)

    await usuario.selectOptions(screen.getByLabelText('Prioridad *'), 'alta')
    await usuario.click(screen.getByRole('button', { name: 'Guardar' }))

    const titulo = screen.getByLabelText('Título *')
    expect(screen.getByText('El título es obligatorio')).toBeInTheDocument()
    expect(titulo).toHaveAttribute('aria-invalid', 'true')
    expect(titulo).toHaveFocus()
    expect(alEnviar).not.toHaveBeenCalled()
  })

  it('sin prioridad no envía y lo indica', async () => {
    const alEnviar = vi.fn()
    const usuario = userEvent.setup()
    render(<FormularioIncidencia alEnviar={alEnviar} />)

    await usuario.type(screen.getByLabelText('Título *'), 'Impresora')
    await usuario.click(screen.getByRole('button', { name: 'Guardar' }))

    expect(screen.getByText('Seleccione una prioridad válida')).toBeInTheDocument()
    expect(alEnviar).not.toHaveBeenCalled()
  })

  it('con datos válidos envía los valores limpios y el responsable como número', async () => {
    const alEnviar = vi.fn().mockResolvedValue()
    const usuario = userEvent.setup()
    render(
      <FormularioIncidencia
        alEnviar={alEnviar}
        conResponsable
        usuarios={[{ id: 7, nombre: 'Luis' }]}
        textoBoton="Registrar"
      />,
    )

    await usuario.type(screen.getByLabelText('Título *'), '  Sin internet  ')
    await usuario.type(screen.getByLabelText('Descripción'), 'Piso 2')
    await usuario.selectOptions(screen.getByLabelText('Prioridad *'), 'critica')
    await usuario.selectOptions(screen.getByLabelText('Responsable'), '7')
    await usuario.click(screen.getByRole('button', { name: 'Registrar' }))

    expect(alEnviar).toHaveBeenCalledWith({
      titulo: 'Sin internet',
      descripcion: 'Piso 2',
      prioridad: 'critica',
      responsable_id: 7,
    })
  })

  it('muestra el error que devuelve el servidor', async () => {
    const alEnviar = vi.fn().mockRejectedValue(new Error('La incidencia está cerrada'))
    const usuario = userEvent.setup()
    render(<FormularioIncidencia alEnviar={alEnviar} inicial={{ titulo: 'A', prioridad: 'baja' }} />)

    await usuario.click(screen.getByRole('button', { name: 'Guardar' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('La incidencia está cerrada')
  })

  it('el contador de caracteres ayuda a respetar el límite del título', async () => {
    const usuario = userEvent.setup()
    render(<FormularioIncidencia alEnviar={vi.fn()} />)

    await usuario.type(screen.getByLabelText('Título *'), 'Hola')

    expect(screen.getByText('4 de 150 caracteres')).toBeInTheDocument()
  })
})
