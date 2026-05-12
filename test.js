import test from 'ava';
import {decorateMenuItem, removeUnusedMenuItems} from './utilities.js';

test('removeUnusedMenuItems removes falsy and hidden items', t => {
	const visibleItem = {label: 'Visible'};

	t.deepEqual(
		removeUnusedMenuItems([
			undefined,
			false,
			{label: 'Hidden', visible: false},
			{label: 'Empty visible', visible: ''},
			visibleItem,
		]),
		[visibleItem],
	);
});

test('removeUnusedMenuItems removes leading, trailing, and duplicate separators', t => {
	const first = {label: 'First'};
	const second = {label: 'Second'};
	const separator = {type: 'separator'};

	t.deepEqual(
		removeUnusedMenuItems([
			{type: 'separator'},
			first,
			separator,
			{type: 'separator'},
			second,
			{type: 'separator'},
		]),
		[
			first,
			separator,
			second,
		],
	);
});

test('decorateMenuItem applies a transform when no click handler is provided', t => {
	const menuItem = {label: 'Copy'};
	const transform = value => value.toUpperCase();

	t.is(decorateMenuItem(menuItem)({transform}), menuItem);
	t.is(menuItem.transform('copy'), 'COPY');
});

test('decorateMenuItem does not apply a transform when a custom click handler is provided', t => {
	const click = () => {};
	const menuItem = {label: 'Copy'};

	t.is(decorateMenuItem(menuItem)({
		click,
		transform: value => value.toUpperCase(),
	}), menuItem);
	t.is(menuItem.transform, undefined);
});
