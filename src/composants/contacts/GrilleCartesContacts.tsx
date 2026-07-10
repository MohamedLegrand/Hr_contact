import type { Contact } from '../../types'
import CarteContact from './CarteContact'

interface GrilleCartesContactsProps {
  contacts: Contact[]
}

export default function GrilleCartesContacts({ contacts }: GrilleCartesContactsProps) {
  return (
    <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2">
      {contacts.map((contact) => (
        <CarteContact key={contact.id} contact={contact} />
      ))}
    </div>
  )
}
