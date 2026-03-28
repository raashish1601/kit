import { expect, test } from 'vitest';
import { get_output_filename } from './prerender.js';

test('keeps the root html fallback for prerendered pages', () => {
	expect(get_output_filename('/', true, '')).toBe('index.html');
});

test('preserves a json extension for root prerendered endpoints', () => {
	expect(get_output_filename('/', false, '', 'application/json')).toBe('index.json');
	expect(
		get_output_filename('/path-base/', false, '/path-base', 'application/json; charset=utf-8')
	).toBe('index.json');
});

test('keeps non-root endpoint filenames unchanged', () => {
	expect(get_output_filename('/rss.xml', false, '')).toBe('rss.xml');
});
