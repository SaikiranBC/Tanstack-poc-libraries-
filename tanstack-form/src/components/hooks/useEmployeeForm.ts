import { useForm } from '@tanstack/react-form'
import { submitEmployee } from '../services/employee.api'
import {
    validateEmail,
    validateRequired,
    validateExperience,
    validateTerms,
} from '../validators/employee.validator'

export const useEmployeeForm = () => {
    const form = useForm({
        defaultValues: {
            name: '',
            email: '',
            department: '',
            experience: 0,
            acceptTerms: false,
            skills: [''],
        },

        onSubmit: async ({ value }) => {
            await submitEmployee(value)

            alert('Employee Registered Successfully!')
        },
    })

    return {
        form,
        validateRequired,
        validateEmail,
        validateExperience,
        validateTerms,
    }
}