type Props = {
  title: string
  description: string
  tech: string
  link: string
}

export default function ProjectCard({ title, description, tech, link }: Props) {
  return (
    <div
      className="bg-[#111827] border border-gray-800 rounded-2xl p-7
                 hover:-translate-y-1 hover:border-indigo-400
                 transition-all duration-300"
    >
      <h3 className="text-xl font-semibold text-white mb-2">
        {title}
      </h3>

      <p className="text-gray-400 text-sm mb-4 leading-relaxed">
        {description}
      </p>

      <p className="text-xs text-gray-500 mb-5">
        {tech}
      </p>

      <a
        href={link}
        target="_blank"
        className="text-indigo-400 text-sm hover:underline"
      >
        View on GitHub →
      </a>
    </div>
  )
}
