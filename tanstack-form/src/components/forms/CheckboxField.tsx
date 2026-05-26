import ErrorMessage from './ErrorMessage'

type Props = {
    label: string
    checked: boolean
    onChange: (value: boolean) => void
    error?: string
}

const CheckboxField = ({
    label,
    checked,
    onChange,
    error,
}: Props) => {
    return (
        <div className="mb-6">
            <div className="flex items-center gap-3 cursor-pointer select-none group">
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) =>
                        onChange(e.target.checked)
                    }
                    className={`w-5 h-5 rounded bg-slate-900/60 text-indigo-600 focus:ring-0 focus:ring-offset-0 cursor-pointer accent-indigo-500 transition-all duration-200 ${
                        error ? 'border-rose-500/50' : 'border-slate-800'
                    }`}
                />

                <label className="text-sm font-medium text-slate-300 group-hover:text-slate-200 cursor-pointer">
                    {label}
                </label>
            </div>
            <ErrorMessage error={error} />
        </div>
    )
}

export default CheckboxField