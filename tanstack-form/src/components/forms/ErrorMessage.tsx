type Props = {
    error?: string
}

const ErrorMessage = ({ error }: Props) => {
    if (!error) return null

    return (
        <div className="flex items-center gap-1.5 mt-1.5 text-rose-400 text-sm font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
            <span>{error}</span>
        </div>
    )
}

export default ErrorMessage