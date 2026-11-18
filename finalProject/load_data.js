async function loadData() {
  try {
    const response = await fetch('./good.json');
    const data = await response.json();
    console.log('data loaded', data);

    return data;
  } catch (error) {
    console.error('Failed to load data:', error);
    throw new Error('Could not load data. Is the page running in Live Server?');
  }
}

export default loadData;