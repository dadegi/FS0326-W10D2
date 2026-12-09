import './App.css';
import { useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { ThemeContext } from './modules/ThemeContext';
import Counter from './components/Counter';
import ListUsers from './components/ListUsers';
import OtherHooks from './components/OtherHooks';
import Posts from './components/Posts';
import { useFetchUsers } from './modules/useFetchUsers';
import FetchSpinner from './components/FetchSpinner';
import FetchError from './components/FetchError';

function App() {
	const FETCH_URL = 'https://jsonplaceholder.typicode.com/users';

	const { data: users, isLoading, fetchError } = useFetchUsers(FETCH_URL);

	const [actualTheme, setActualTheme] = useState('light');
	const [selected, setSelected] = useState(null);

	const changeTheme = () =>
		setActualTheme((theme) => (theme === 'light' ? 'dark' : 'light'));

	return (
		<ThemeContext value={{ actualTheme, changeTheme }}>
			<div
				data-bs-theme={actualTheme}
				className='bg-body text-body min-vh-100'
			>
				<header className='container-fluid bg-dark py-2 d-flex justify-content-center align-items-center gap-3'>
					<h1 className='text-center text-light mb-0'>REACT HOOKS</h1>
					<Button
						variant='outline-light'
						size='sm'
						onClick={changeTheme}
					>
						Tema {actualTheme === 'light' ? 'scuro' : 'chiaro'}
					</Button>
				</header>
				<Container className='pb-4'>
					<Row className='mt-3'>
						<Col md={6}>
							<h3>Lista utenti</h3>
							{isLoading && <FetchSpinner />}
							{fetchError && <FetchError error={fetchError} />}
							{!isLoading && !fetchError && users && (
								<ListUsers
									users={users}
									selectedId={selected}
									onSelect={setSelected}
								/>
							)}
						</Col>
						<Col md={6}>
							<Posts userId={selected} />
						</Col>
					</Row>
					<hr />
					<Row className='g-4'>
						<Col md={6}>
							<Counter />
						</Col>
						<Col md={6}>
							<OtherHooks />
						</Col>
					</Row>
				</Container>
			</div>
		</ThemeContext>
	);
}

export default App;
