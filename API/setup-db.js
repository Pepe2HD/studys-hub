const { execSync } = require('child_process');

function runCommand(command, description, ignoreCodes = []) {
    try {
        console.log(`\n➡️ ${description}...`);
        execSync(command, { stdio: 'inherit' });
    } catch (error) {
        const output = `${error.stdout || ''}${error.stderr || ''}${error.message || ''}`;

        const alreadyExists = ignoreCodes.some(code =>
            output.includes(code)
        );

        if (alreadyExists) {
            console.log('⚠️ Banco de dados já existe. Continuando...');
            return;
        }

        console.error(`❌ Erro ao ${description}`);
        console.error(error.message);
        process.exit(1);
    }
}

console.log('🚀 Iniciando setup do banco de dados...');

runCommand('npx sequelize-cli db:create', 'criar o banco de dados', ['42P04', 'already exists']);

runCommand('npx sequelize-cli db:migrate', 'rodar todas as migrations');

runCommand('npx sequelize-cli db:seed:all', 'rodar todos os seeders');

console.log('\n🎉 Banco de dados pronto e populado com sucesso!');
