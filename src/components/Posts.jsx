import { ListGroup, Alert } from 'react-bootstrap';
import { useFetchUsers } from '../modules/useFetchUsers';
import FetchSpinner from './FetchSpinner';
import FetchError from './FetchError';

const FETCH_URL = 'https://jsonplaceholder.typicode.com/posts?userId=';

const Posts = ({ userId }) => {
	const {
		data: posts,
		isLoading,
		fetchError,
	} = useFetchUsers(userId ? FETCH_URL + userId : null);

	if (!userId) {
		return (
			<Alert variant='secondary'>
				Nessun utente selezionato: clicca un nome per vedere i post
			</Alert>
		);
	}

	return (
		<>
			<h3>Post dell'utente</h3>
			{isLoading && <FetchSpinner />}
			{fetchError && <FetchError />}
			{!isLoading && !fetchError && posts && (
				<ListGroup variant='flush'>
					{posts.map((post) => (
						<ListGroup.Item key={post.id}>
							{post.title}
						</ListGroup.Item>
					))}
				</ListGroup>
			)}
		</>
	);
};

export default Posts;
