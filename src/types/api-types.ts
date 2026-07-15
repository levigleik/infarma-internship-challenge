export interface GetData {
	url: string;
	query?: string;
	id?: number;
	signal?: AbortSignal;
}

export interface DefaultGetData {
	// page?: number;
	// limit?: number;
	signal?: AbortSignal;
}

export interface DefaultPutReturn {
	message: string;
}

export interface DefaultDeleteReturn {
	message: string;
	id: number;
}

export interface PostData<TForm> {
	url: string;
	data: TForm;
	signal?: AbortSignal;
}
export interface PutData<TForm> {
	url: string;
	data: TForm;
	id: number;
	signal?: AbortSignal;
}
export interface DeleteData {
	id: number;
	url: string;
	signal?: AbortSignal;
}
