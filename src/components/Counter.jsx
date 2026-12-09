import { useState, useEffect } from 'react';
import { Button, ButtonGroup } from 'react-bootstrap';

const Counter = () => {
	const [count, setCount] = useState(0);
	const [numArray, setNumArray] = useState([1, 5, 18, 13, 27]);
	const [seconds, setSeconds] = useState(0);

	// Questo useEffect sostituisce componentDidMount, viene eseguito cioè una sola volta dopo il montaggio. Il return serve a simulare componentWillUnmount, e serve il clearInterval perché a ogni rimontaggio resterebbe in memoria il timer precedente
	useEffect(() => {
		const intervalId = setInterval(() => {
			setSeconds((prev) => prev + 1);
		}, 1000);
		return () => clearInterval(intervalId);
	}, []);

	// useEffect seconza dipendenze, viene eseguito a ogni cambio di render (qui ogni secondo)
	// useEffect(() => {
	// 	console.log(`render completo: secondi trascorsi ${seconds}`);
	// });

    // useEffect come componentDidMount e componentDidUpdate: viene eseguito la prima volta e soltanto quando count cambia
    useEffect(() => {
        console.log(`count è cambiato: valore attuale ${count}`);
    }, [count]);

	const add = () => {
		setCount((c) => c + 1);
	};

	const reduce = () => {
		setCount((c) => c - 1);
	};

	return (
		<div className='p-3 border rounded'>
			<h3>Contatore: {count}</h3>
			<ButtonGroup className='mb-3'>
				<Button onClick={add}>Incrementa</Button>
				<Button onClick={reduce}>Decrementa</Button>
			</ButtonGroup>
			<p className='mb-0'>Secondi trascorsi: {seconds}</p>
		</div>
	);
};

export default Counter;
