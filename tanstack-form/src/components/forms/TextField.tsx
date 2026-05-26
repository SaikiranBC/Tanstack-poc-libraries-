import ErrorMessage from './ErrorMessage'

type Props = {
    label: string
    value: string | number
    onChange: (value: string) => void
    error?: string
    type?: string
}

const TextField = ({
    label,
    value,
    onChange,
    error,
    type = 'text',
}: Props) => {
    return (
        <div className="mb-5">
            <label className="block text-sm font-semibold text-slate-300 tracking-wide mb-1.5">
                {label}
            </label>

            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={`w-full bg-slate-900/60 border text-slate-100 rounded-xl px-4 py-2.5 outline-none transition-all duration-200 placeholder-slate-500 text-base ${
                    error
                        ? 'border-rose-500/50 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10'
                        : 'border-slate-800 hover:border-slate-700 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10'
                }`}
            />

            <ErrorMessage error={error} />
        </div>
    )
}

export default TextField