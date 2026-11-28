import { Image as ImageIcon } from 'lucide-react'
import type { Project } from '../types'

export function ProjectVisual({ project, full = false }: { project: Project; full?: boolean }) {
  const mobile = project.images.length > 1
  const images = full || mobile ? project.images : project.images.slice(0, 1)

  return (
    <div className={'project-visual visual--' + project.slug + (mobile ? ' visual--mobile' : '') + (full ? ' visual--full' : '')}>
      {images.length ? images.map((image) => <img key={image.src} src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />)
        : <span className="image-placeholder"><ImageIcon /> Imagem do projeto em breve</span>}
    </div>
  )
}
