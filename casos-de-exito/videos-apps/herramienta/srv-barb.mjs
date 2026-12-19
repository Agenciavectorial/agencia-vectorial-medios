const [dir, puerto] = process.argv.slice(2);
const { levantar } = await import(dir + '/dev/servidor.mjs');
const s = await levantar({ puerto: Number(puerto), estado: 'dev/.estado-video', variables: { DEMO: '1', DEMO_REINICIO: '1' } });
console.log('LISTO', s.base);
setInterval(()=>{}, 1e6);
