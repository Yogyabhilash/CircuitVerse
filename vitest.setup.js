/**
 * @vitest-environment jsdom
 */

import fs from 'fs';
import path from 'path';
// eslint-disable-next-line import/no-extraneous-dependencies
import { vi } from 'vitest';
import inputSpinner from 'bootstrap-input-spinner/src/bootstrap-input-spinner';
import Array from './simulator/src/arrayHelpers';

// Stub CodeMirror 5 CJS entrypoints in jsdom (matching previous Jest automock behavior).
const codeMirrorMock = vi.hoisted(() => ({
    fromTextArea: vi.fn(() => ({ setValue: () => {}, refresh: () => {} })),
    commands: {},
    hint: { anyword: vi.fn() },
    defineMode: vi.fn(),
    defineMIME: vi.fn(),
    registerHelper: vi.fn(),
    registerGlobalHelper: vi.fn(),
}));

vi.mock('codemirror', () => ({ default: codeMirrorMock, ...codeMirrorMock }));
vi.mock('codemirror/lib/codemirror.js', () => ({ default: codeMirrorMock, ...codeMirrorMock }));
vi.mock('codemirror/mode/verilog/verilog.js', () => ({}));
vi.mock('codemirror/mode/javascript/javascript', () => ({}));
vi.mock('codemirror/addon/edit/closebrackets.js', () => ({}));
vi.mock('codemirror/addon/edit/closebrackets', () => ({}));
vi.mock('codemirror/addon/hint/anyword-hint.js', () => ({}));
vi.mock('codemirror/addon/hint/anyword-hint', () => ({}));
vi.mock('codemirror/addon/hint/show-hint.js', () => ({}));
vi.mock('codemirror/addon/hint/show-hint', () => ({}));
vi.mock('codemirror/addon/display/autorefresh.js', () => ({}));

global.inputSpinner = inputSpinner;

window.restrictedElements = [];
window.userSignedIn = true;
window.embed = false;
window.Array = Array;

const html = fs.readFileSync(
    path.resolve(process.cwd(), 'app/views/simulator/edit.html.erb'),
    'utf8',
);
document.documentElement.innerHTML = html.toString();
