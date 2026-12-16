import { createContext } from 'react'

export type Employee = {
  firstName: string
  lastName: string
  email: string
  phone: string
  role: string
}

export const initialEmployee: Employee = {
  firstName: 'David',
  lastName: 'More',
  email: 'davidmore@gmail.com',
  phone: '9176838084',
  role: 'UI/UX Designer'
}

type EmployeeContextType = {
  employee: Employee
  updateEmployee: (data: Employee) => void
}

export const EmployeeContext = createContext<EmployeeContextType>({
  employee: initialEmployee,
  updateEmployee: () => {}
})