import { useParams } from 'react-router-dom'
import { UserForm } from '../components/UserForm'

export const EditUser = () => {
  const { id } = useParams<{ id: string }>()
  return <UserForm userId={Number(id)} />
}
