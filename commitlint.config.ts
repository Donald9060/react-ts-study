export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'docs',
        'style',
        'build',
        'refactor',
        'revert',
        'test',
        'perf',
        'chore',
        'ci',
      ],
    ],
    'subject-case': [0],
  },
}
