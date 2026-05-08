export const formatarData = (data) => {
  if (!data) return '—';
  const meses = [
    'janeiro', 'fevereiro', 'março', 'abril',
    'maio', 'junho', 'julho', 'agosto',
    'setembro', 'outubro', 'novembro', 'dezembro'
  ];
  const [ano, mes, dia] = data.split('-');
  return `${parseInt(dia)} de ${meses[parseInt(mes) - 1]} de ${ano}`;
};