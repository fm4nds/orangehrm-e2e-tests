import 'dotenv/config';

function required(name) {
	const value = process.env[name];
	if (!value) {
		throw new Error(
			`Missing environment variable ${name}. Copy .env.example to .env and fill it in.`,
		);
	}
	return value;
}

export const credentials = {
	username: required('ORANGEHRM_USERNAME'),
	password: required('ORANGEHRM_PASSWORD'),
};
