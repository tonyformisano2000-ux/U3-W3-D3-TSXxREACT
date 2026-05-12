import { useState } from 'react'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'

interface FormValues {
  email: string
  password: string
  checkbox: boolean
}

function FormExample() {
  const [values, setValues] = useState<FormValues>({
    email: '',
    password: '',
    checkbox: false,
  })

  return (
    <Form
      onSubmit={(e) => {
        e.preventDefault()
        // chiamata API, etc. etc.
      }}
    >
      <Form.Group className="mb-3">
        <Form.Label>Email address</Form.Label>
        <Form.Control
          type="email"
          placeholder="Enter email"
          value={values.email}
          onChange={(e) =>
            setValues({
              ...values,
              email: e.target.value,
            })
          }
        />
        <Form.Text className="text-muted">
          We'll never share your email with anyone else.
        </Form.Text>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Password</Form.Label>
        <Form.Control
          type="password"
          placeholder="Password"
          value={values.password}
          onChange={(e) =>
            setValues({
              ...values,
              password: e.target.value,
            })
          }
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Check
          type="checkbox"
          label="Check me out"
          checked={values.checkbox}
          onChange={(e) => {
            setValues({
              ...values,
              checkbox: e.target.checked,
            })
          }}
        />
      </Form.Group>
      <Button variant="primary" type="submit">
        Submit
      </Button>
    </Form>
  )
}

export default FormExample
