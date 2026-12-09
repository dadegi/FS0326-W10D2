import { ListGroup, Alert, Spinner } from 'react-bootstrap';

const ListUsers = ({ users, selectedId, onSelect }) => {
	const selectedUser = users.find((u) => u.id === selectedId);

	return (
		<>
			<ListGroup>
				{users?.map((user) => (
					<ListGroup.Item
						key={user.id}
						action
						className={user.id === selectedId ? 'selected' : ''}
						onClick={() => onSelect(user.id)}
					>
						{user.name} - {user.email}
					</ListGroup.Item>
				))}
			</ListGroup>
			<p className='mt-3'>
				{selectedUser
					? `Hai selezionato ${selectedUser.name}`
					: 'Nessun utente selezionato'}
			</p>
		</>
	);
};

export default ListUsers;
