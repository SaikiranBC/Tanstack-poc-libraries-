export const validateRequired = (value: string) => {
    return !value ? 'This field is required' : undefined
}

export const validateEmail = (value: string) => {
    if (!value) return 'Email is required'

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    return !emailRegex.test(value)
        ? 'Please enter valid email'
        : undefined
}

export const validateExperience = (value: number) => {
    if (value === undefined || value === null || value <= 0) {
        return 'Years of experience must be greater than 0'
    }
    return undefined
}

export const validateTerms = (value: boolean) => {
    return !value ? 'You must accept the terms and conditions' : undefined
}