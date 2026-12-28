import type { Subprocessor, SubprocessorPayload } from './types.ts'

const BASE = '/ocs/v2.php/apps/dpatracker/subprocessors'

async function ocsRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
	const res = await fetch(BASE + path, {
		...options,
		headers: {
			'OCS-APIREQUEST': 'true',
			Accept: 'application/json',
			'Content-Type': 'application/json',
			...options.headers,
		},
	})
	const json = await res.json()
	if (!res.ok) {
		throw new Error(json?.ocs?.meta?.message ?? 'Request failed')
	}
	return json.ocs.data as T
}

export function fetchAll(): Promise<Subprocessor[]> {
	return ocsRequest<Subprocessor[]>('')
}

export function fetchOne(id: number): Promise<Subprocessor> {
	return ocsRequest<Subprocessor>(`/${id}`)
}

export function createOne(payload: SubprocessorPayload): Promise<Subprocessor> {
	return ocsRequest<Subprocessor>('', {
		method: 'POST',
		body: JSON.stringify(payload),
	})
}

export function updateOne(id: number, payload: SubprocessorPayload): Promise<Subprocessor> {
	return ocsRequest<Subprocessor>(`/${id}`, {
		method: 'PUT',
		body: JSON.stringify(payload),
	})
}

export function deleteOne(id: number): Promise<void> {
	return ocsRequest<void>(`/${id}`, { method: 'DELETE' })
}
