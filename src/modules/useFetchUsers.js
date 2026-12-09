import { useState, useEffect } from 'react';

export const useFetchUsers = (fetchUrl) => {
	const [data, setData] = useState(null);
	const [isLoading, setIsLoading] = useState(false);
	const [fetchError, setFetchError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		const loadData = async () => {
			setIsLoading(true);
			setFetchError(null);

			try {
				const response = await fetch(fetchUrl, {
					signal: controller.signal,
				});
				if (!response.ok)
					throw new Error(
						`Errore fetch ${response.status}: ${response.text()}`,
					);
				setData(await response.json());
			} catch (err) {
				if (err.name !== 'AbortError') setFetchError(err.message);
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		};
		loadData();
		return () => controller.abort();
	}, [fetchUrl]);

	return { data, isLoading, fetchError };
};