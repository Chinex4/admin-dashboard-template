import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { departments, organizations, roles, users } from '../../mock/data'
import { useCreateUserMutation } from '../../services/baseApi'
import type { AuthMethod } from '../../types/domain'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Select } from '../ui/select'
import { Switch } from '../ui/switch'

const schema = z.object({
  firstName: z.string().min(2, 'Enter a first name'),
  lastName: z.string().min(2, 'Enter a last name'),
  email: z.email('Enter a valid email'),
  phone: z.string().min(7, 'Enter a valid phone number'),
  organization: z.string().min(1),
  department: z.string().min(1),
  jobTitle: z.string().min(2, 'Enter a job title'),
  role: z.string().min(1),
  manager: z.string().min(2, 'Select a manager'),
  authMethod: z.enum(['Password', 'Google SSO', 'Microsoft SSO', 'Okta', 'SAML', 'Passkey']),
  requireMfa: z.boolean(),
  sendInvitation: z.boolean(),
})

type FormValues = z.infer<typeof schema>

type CreateUserFormProps = {
  onCreated: (message: string) => void
}

export function CreateUserForm({ onCreated }: CreateUserFormProps) {
  const [createUser, { isLoading }] = useCreateUserMutation()
  const {
    formState: { errors },
    handleSubmit,
    register,
    setValue,
    watch,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      organization: organizations[0].name,
      department: departments[0].name,
      role: roles[7].name,
      manager: `${users[0].firstName} ${users[0].lastName}`,
      authMethod: 'Okta',
      requireMfa: true,
      sendInvitation: true,
    },
  })
  const onSubmit = handleSubmit(async (values) => {
    await createUser({ ...values, authMethod: values.authMethod as AuthMethod }).unwrap()
    onCreated('User created and RTK Query cache invalidated.')
  })
  return (
    <form className="grid gap-4" onSubmit={onSubmit}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Input label="First Name" {...register('firstName')} error={errors.firstName?.message} />
        <Input label="Last Name" {...register('lastName')} error={errors.lastName?.message} />
        <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
        <Input label="Phone" {...register('phone')} error={errors.phone?.message} />
        <Select label="Organization" options={organizations.map((item) => item.name)} {...register('organization')} />
        <Select label="Department" options={departments.map((item) => item.name)} {...register('department')} />
        <Input label="Job Title" {...register('jobTitle')} error={errors.jobTitle?.message} />
        <Select label="Role" options={roles.map((item) => item.name)} {...register('role')} />
        <Select label="Manager" options={users.slice(0, 18).map((item) => `${item.firstName} ${item.lastName}`)} {...register('manager')} />
        <Select label="Authentication Method" options={['Password', 'Google SSO', 'Microsoft SSO', 'Okta', 'SAML', 'Passkey']} {...register('authMethod')} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Switch label="Require MFA" checked={watch('requireMfa')} onCheckedChange={(checked) => setValue('requireMfa', checked)} />
        <Switch label="Send Invitation" checked={watch('sendInvitation')} onCheckedChange={(checked) => setValue('sendInvitation', checked)} />
      </div>
      <div className="flex justify-end gap-2">
        <Button type="submit" variant="primary" disabled={isLoading}>
          {isLoading ? 'Creating...' : 'Create User'}
        </Button>
      </div>
    </form>
  )
}
