import { isArray, isBuiltIn, isObject, isString } from "./typeGuards";

/**
 * Converts an unknown value to the desired case.
 * @param input - The input value to convert.
 * @param convertString - Function to convert a string to the desired case.
 * @returns The converted value.
 */
export function convertInput(
	input: unknown,
	convertString: (str: string) => string,
): unknown {
	if (isString(input)) {
		return convertString(input);
	}
	if (isArray(input)) {
		return input.map((item) => convertInput(item, convertString));
	}
	if (isObject(input)) {
		return transformObject(input, convertString);
	}

	return input;
}

/**
 * Generic object key transformation.
 * @param object - The object to transform.
 * @param transformKey - Function to transform each key.
 * @returns The transformed object.
 */
export function transformObject<T>(
	object: Record<string, unknown>,
	transformKey: (key: string) => string,
): T {
	const result = {} as Record<string, unknown>;

	for (const [key, value] of Object.entries(object)) {
		result[transformKey(key)] = transformValue(value, transformKey);
	}

	return result as T;
}

/**
 * Transforms keys of objects nested in a value, leaving primitives as-is.
 * @param value - The value to transform.
 * @param transformKey - Function to transform each key.
 * @returns The transformed value.
 */
function transformValue(
	value: unknown,
	transformKey: (key: string) => string,
): unknown {
	if (isBuiltIn(value)) {
		return value;
	}
	if (isArray(value)) {
		return value.map((item) => transformValue(item, transformKey));
	}
	if (isObject(value)) {
		return transformObject(value, transformKey);
	}

	return value;
}
