import TextField from '../../components/forms/TextField'
import SelectField from '../../components/forms/SelectField'
import CheckboxField from '../../components/forms/CheckboxField'
import { useEmployeeForm } from '../../components/hooks/useEmployeeForm'

const CreateEmployee = () => {
    const {
        form,
        validateRequired,
        validateEmail,
        validateExperience,
        validateTerms,
    } = useEmployeeForm()

    return (
        <div className="max-w-2xl mx-auto px-4 py-12">
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-8 shadow-2xl shadow-slate-950/30">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-extrabold text-white tracking-tight">
                        Employee Registration
                    </h1>
                    <p className="text-slate-400 mt-2 text-sm">
                        Register a new employee by filling out the details below.
                    </p>
                </div>

                <form
                    onSubmit={(e) => {
                        e.preventDefault()
                        form.handleSubmit()
                    }}
                    className="space-y-5"
                >
                    {/* Name */}
                    <form.Field
                        name="name"
                        validators={{
                            onChange: ({ value }) =>
                                validateRequired(value),
                            onSubmit: ({ value }) =>
                                validateRequired(value),
                        }}
                    >
                        {(field) => (
                            <TextField
                                label="Full Name"
                                value={field.state.value}
                                onChange={field.handleChange}
                                error={field.state.meta.errors[0] as string}
                            />
                        )}
                    </form.Field>

                    {/* Email */}
                    <form.Field
                        name="email"
                        validators={{
                            onChange: ({ value }) =>
                                validateEmail(value),
                            onSubmit: ({ value }) =>
                                validateEmail(value),
                        }}
                    >
                        {(field) => (
                            <TextField
                                label="Email Address"
                                value={field.state.value}
                                onChange={field.handleChange}
                                error={field.state.meta.errors[0] as string}
                                type="email"
                            />
                        )}
                    </form.Field>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Department */}
                        <form.Field
                            name="department"
                            validators={{
                                onChange: ({ value }) =>
                                    validateRequired(value),
                                onSubmit: ({ value }) =>
                                    validateRequired(value),
                            }}
                        >
                            {(field) => (
                                <SelectField
                                    label="Department"
                                    value={field.state.value}
                                    onChange={field.handleChange}
                                    error={field.state.meta.errors[0] as string}
                                />
                            )}
                        </form.Field>

                        {/* Experience */}
                        <form.Field
                            name="experience"
                            validators={{
                                onChange: ({ value }) =>
                                    validateExperience(value),
                                onSubmit: ({ value }) =>
                                    validateExperience(value),
                            }}
                        >
                            {(field) => (
                                <TextField
                                    label="Years of Experience"
                                    type="number"
                                    value={field.state.value}
                                    onChange={(value) =>
                                        field.handleChange(Number(value))
                                    }
                                    error={field.state.meta.errors[0] as string}
                                />
                            )}
                        </form.Field>
                    </div>

                    {/* Skills */}
                    <form.Field name="skills">
                        {(field) => (
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-slate-300 tracking-wide mb-1.5">
                                    Skills
                                </label>

                                <div className="space-y-2">
                                    {field.state.value.map(
                                        (skill, index) => (
                                            <div key={index} className="flex gap-2 items-center">
                                                <input
                                                    value={skill}
                                                    onChange={(e) => {
                                                        const updated = [
                                                            ...field.state.value,
                                                        ]
                                                        updated[index] =
                                                            e.target.value
                                                        field.handleChange(updated)
                                                    }}
                                                    className="flex-1 bg-slate-900/60 border border-slate-800 hover:border-slate-700 text-slate-100 rounded-xl px-4 py-2.5 outline-none transition-all duration-200 text-base focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 placeholder-slate-500"
                                                    placeholder="Enter Skill (e.g. React)"
                                                />
                                                {field.state.value.length > 1 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const updated = field.state.value.filter(
                                                                (_, i) => i !== index
                                                            )
                                                            field.handleChange(updated)
                                                        }}
                                                        className="p-2.5 text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 rounded-xl transition-all duration-200 cursor-pointer"
                                                        title="Remove Skill"
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                    </button>
                                                )}
                                            </div>
                                        ),
                                    )}
                                </div>

                                <button
                                    type="button"
                                    className="w-full py-2.5 px-4 bg-slate-800/40 hover:bg-slate-800 text-indigo-450 hover:text-indigo-400 border border-slate-800 hover:border-slate-700 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 mt-3 cursor-pointer"
                                    onClick={() =>
                                        field.handleChange([
                                            ...field.state.value,
                                            '',
                                        ])
                                    }
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                                    </svg>
                                    Add Skill
                                </button>
                            </div>
                        )}
                    </form.Field>

                    {/* Terms */}
                    <form.Field
                        name="acceptTerms"
                        validators={{
                            onChange: ({ value }) =>
                                validateTerms(value),
                            onSubmit: ({ value }) =>
                                validateTerms(value),
                        }}
                    >
                        {(field) => (
                            <CheckboxField
                                label="I accept the terms and conditions"
                                checked={field.state.value}
                                onChange={field.handleChange}
                                error={field.state.meta.errors[0] as string}
                            />
                        )}
                    </form.Field>

                    {/* Buttons */}
                    <div className="flex gap-4 pt-4 border-t border-slate-800/80">
                        <button
                            type="button"
                            className="px-6 py-3 bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700/80 rounded-xl font-semibold transition-all duration-200 active:scale-98 cursor-pointer"
                            onClick={() => form.reset()}
                        >
                            Reset
                        </button>

                        <button
                            type="submit"
                            className="flex-1 py-3 px-6 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-xl font-semibold shadow-lg shadow-indigo-500/25 transition-all duration-200 active:scale-98 hover:-translate-y-0.5 cursor-pointer text-center"
                        >
                            Submit Registration
                        </button>
                    </div>
                </form>

            </div>
        </div>
    )
}

export default CreateEmployee