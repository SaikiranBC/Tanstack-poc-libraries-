import type { EmployeeFormValues } from '../types/employee.types'

export const submitEmployee = async (
    data: EmployeeFormValues,
) => {
    console.log('Submitting employee registration to JSONPlaceholder API...', data)

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        })

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`)
        }

        const result = await response.json()
        console.log('JSONPlaceholder API Response Success:', result)
        return result
    } catch (error) {
        console.error('JSONPlaceholder API Response Failure:', error)
        throw error
    }
}