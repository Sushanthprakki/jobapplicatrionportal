import { useState } from 'react'

function useFormValidation(initialValues, validate) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleValidate = () => {
    const errs = validate(values)
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  return { values, errors, handleChange, handleValidate }
}

export default useFormValidation