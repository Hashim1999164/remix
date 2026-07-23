/**
 * Runs a data-table database command from structured invocation options.
 *
 * @param options Database command and application database values.
 * @returns The exit code the host CLI should use.
 */
export async function runRemixDb(options) {
    if (options.command === 'migrate') {
        let migrateOptions = options.to === undefined ? undefined : { to: options.to };
        await options.db.migrate(await options.getMigrations(), migrateOptions);
        return 0;
    }
    if (options.command === 'reset') {
        await options.db.reset({
            migrations: await options.getMigrations(),
            seed: options.seed,
        });
        return 0;
    }
    if (options.command === 'seed') {
        await options.seed(options.db);
        return 0;
    }
    if (options.command === 'status') {
        let entries = await options.db.migrationStatus(await options.getMigrations());
        for (let entry of entries) {
            console.log(entry.id + ' ' + entry.name + ' ' + entry.status);
        }
        return 0;
    }
    await options.db.wipe();
    return 0;
}
