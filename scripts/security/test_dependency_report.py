import unittest

from dependency_report import report


class DependencyReportTests(unittest.TestCase):
    def test_version_bump_and_unchanged_dependencies(self):
        self.assertIn('Изменений для ревью нет', report(({'version': '1'}, {}), ({'version': '2'}, {})))

    def test_manifest_scopes_and_root_scripts(self):
        manifest = {'devDependencies': {'react': '18'}, 'peerDependencies': {'react': '^18'},
                    'scripts': {'postinstall': 'echo "</pre>"'}}
        text = report(({}, {}), (manifest, {'node_modules/react': {'version': '18'}}))
        for expected in ['devDependencies.react', 'peerDependencies.react', 'прямая dev/peer',
                         'react: новая прямая зависимость (peer)', 'scripts.postinstall', '&lt;/pre&gt;']:
            self.assertIn(expected, text)

    def test_lock_only_nested_package_source_and_install_script(self):
        path = 'node_modules/app/node_modules/helper'
        old = {'version': '1.0.0', 'dev': True}
        new = dict(old, resolved='https://packages.example/helper.tgz', hasInstallScript=True)
        text = report(({}, {path: old}), ({}, {path: new}))
        for expected in [path, 'транзитивная dev', 'сторонний источник https://packages.example',
                         'проверьте install-скрипт версии 1.0.0']:
            self.assertIn(expected, text)

    def test_npmrc_only_change_requires_review(self):
        self.assertIn('.npmrc: проверьте реестр', report(({}, {}), ({}, {}), npmrc_changed=True))

    def test_existing_package_changes_dependency_edge(self):
        path = 'node_modules/helper'
        old = {'version': '1', 'dependencies': {'leaf': '^1'}}
        for version in ('1', '2'):
            with self.subTest(version=version):
                new = dict(old, version=version, dependencies={'leaf': '^2'})
                text = report(({}, {path: old}), ({}, {path: new}))
                self.assertIn(f'{path} dependencies.leaf: ^1 → ^2', text)

    def test_integrity_change_and_removal(self):
        path = 'node_modules/helper'
        base = ({}, {path: {'version': '1', 'integrity': 'old'}})
        self.assertIn('integrity', report(base, ({}, {path: {'version': '1', 'integrity': 'new'}})))
        self.assertIn('→ —', report(base, ({}, {})))

    def test_registry_tarball_matches_package_name_and_version(self):
        registry = 'https://registry.npmjs.org/'
        cases = [
            ('node_modules/helper', {}, 'helper/-/helper-1.0.0.tgz'),
            ('node_modules/app/node_modules/@team/helper', {}, '@team/helper/-/helper-1.0.0.tgz'),
            ('node_modules/alias', {'name': '@team/helper'}, '@team%2Fhelper/-/helper-1.0.0.tgz'),
        ]
        for path, metadata, tarball in cases:
            old = dict(metadata, version='1.0.0', resolved=registry + tarball, integrity='old')
            with self.subTest(path=path):
                self.assertNotIn('Требуется обоснование', report(({}, {}), ({}, {path: old})))
            for other in ['other/-/other-1.0.0.tgz', tarball.replace('1.0.0', '2.0.0')]:
                with self.subTest(path=path, other=other):
                    new = dict(old, resolved=registry + other, integrity='new')
                    text = report(({}, {path: old}), ({}, {path: new}))
                    review = text.split('**Изменения в package.json')[0]
                    self.assertIn(f'{path}: URL архива', review)

    def test_existing_integrity_requires_review_at_same_version_and_source(self):
        path = 'node_modules/helper'
        package = {'version': '1.0.0', 'resolved': 'https://registry.npmjs.org/helper/-/helper-1.0.0.tgz'}
        old = dict(package, integrity='old')
        for new in [dict(package, integrity='new'), package]:
            with self.subTest(new=new):
                text = report(({}, {path: old}), ({}, {path: new}))
                self.assertIn(f'{path}: изменилось поле integrity', text.split('**Изменения в package.json')[0])
        updated = dict(package, version='2.0.0', resolved=package['resolved'].replace('1.0.0', '2.0.0'),
                       integrity='new')
        self.assertNotIn('Требуется обоснование', report(({}, {path: old}), ({}, {path: updated})))
