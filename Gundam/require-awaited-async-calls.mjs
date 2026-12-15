// Thanks to ChatGPT for this AST-based check which integrates with ESLint and is more thorough than my regex solution.
const asyncFunctions = new Set([
	'chooseCard', 'destroy', 'sleep', 'activate', 'battle',
	'pair', 'recover', 'breakShield', 'deploy', 'deployFromTrash',
	'draw', 'discard', 'paid', 'pay', 'placeEXResource',
	'loadCards', 'loadNewCards', 'render', 'attackStep',
	'actionStep', 'doBattle', 'dealBattleDamage', 'dealDamage',
	'run', 'publish', 'runCard', 'runCard2', 'playGame', 'playGames'
]);

function getFunctionName(callee) {
	if (callee.type === 'Identifier')
		return callee.name;

	if (callee.type === 'MemberExpression') {
		if (!callee.computed && callee.property.type === 'Identifier')
			return callee.property.name;

		if (callee.computed && callee.property.type === 'Literal')
			return callee.property.value;
	}

	return null;
}

function isAwaited(node) {
    let current = node;

    while (current.parent) {
        const parent = current.parent;

        if (parent.type === 'AwaitExpression' &&
            parent.argument === current)
            return true;

        if (parent.type === 'UnaryExpression' &&
            parent.operator === 'void' &&
            parent.argument === current)
            return true;

        if (parent.type === 'ChainExpression' &&
            parent.expression === current ||
            parent.type === 'MemberExpression' &&
            parent.object === current ||
            parent.type === 'CallExpression' &&
            parent.callee === current ||
            parent.type === 'ArrayExpression' &&
            parent.elements.includes(current) ||
            parent.type === 'SpreadElement' &&
            parent.argument === current) {
            current = parent;
            continue;
        }

        if (parent.type === 'CallExpression' &&
            parent.arguments.includes(current) &&
            parent.callee.type === 'MemberExpression' &&
            parent.callee.object.type === 'Identifier' &&
            parent.callee.object.name === 'Promise' &&
            ['all', 'allSettled', 'race', 'any'].includes(
                parent.callee.property.name
            )) {
            current = parent;
            continue;
        }

        return false;
    }

    return false;
}

export default {
	meta: {
		type: 'problem',
		docs: {
			description: 'Require explicit await for known async functions'
		},
		schema: [],
		messages: {
			missingAwait: "Async function '{{name}}' must be explicitly awaited."
		}
	},

	create(context) {
		return {
			CallExpression(node) {
				const name = getFunctionName(node.callee);

				if (asyncFunctions.has(name) && !isAwaited(node)) {
					context.report({
						node,
						messageId: 'missingAwait',
						data: { name }
					});
				}
			}
		};
	}
};
