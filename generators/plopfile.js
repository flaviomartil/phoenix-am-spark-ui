module.exports = function (plop) {
  plop.setGenerator('component', {
    description: 'Generate component files',
    prompts: [
      {
        type: 'input',
        name: 'componentName',
        message: 'What is your component name? ',
        validate: function (value) {
          if (/.+/.test(value)) {
            return true;
          }
          return "component name is required";
        },
      },
    ],
    actions: [
      {
        type: 'add',
        path: '../packages/core/src/{{pascalCase componentName}}/{{pascalCase componentName}}.tsx',
        templateFile: './plop-templates/component.hbs'
      },
      {
        type: 'add',
        // Docs demo: shows up on the component's page automatically.
        path: '../site/src/demos/{{kebabCase componentName}}/01-basic.tsx',
        templateFile: './plop-templates/component.demo.hbs'
      },
      {
        type: 'add',
        path: '../packages/core/src/{{pascalCase componentName}}/index.ts',
        templateFile: './plop-templates/component.index.hbs'
      },
      {
        type: 'append',
        path: '../packages/core/src/index.ts',
        templateFile: './plop-templates/component.export.hbs',
        separator: '\n'
      },
      function printNextSteps(answers) {
        const name = plop.getHelper('pascalCase')(answers.componentName);
        const slug = plop.getHelper('kebabCase')(answers.componentName);
        return [
          `${name} is created and exported from packages/core/src/index.ts.`,
          'Still to do:',
          `  - packages/core/tsup.config.ts: add "${slug}/index": "src/${name}/index.ts"`,
          `  - packages/core/package.json: add the "./${slug}" exports entry (and typesVersions)`,
          `  - scripts/entries.mjs: add ['${slug}', ['${name}/${name}.tsx'], '<category>']`,
          `  - packages/core/src/styles/: write the .sp-${slug} CSS, and import a new file from index.css`,
          `  - site/src/demos/${slug}/: add more demos and a playground.tsx`,
        ].join('\n');
      },
    ]
  })
}
