document.addEventListener('DOMContentLoaded', () => {
  const generateBtn = document.getElementById('generateBtn');
  const statusDiv = document.getElementById('status');

  const foldersToCreate = [
    "1. Acords de Govern",
    "2. Informes",
    "3. Actes",
    "4. CCAA",
    "5. Notes",
    "6. Estatuts",
    "7. Altres",
    "8. JG i Consell Adm",
    "9. Nomenaments",
    "10. Informes control financer"
  ];

  const selectBtn = document.getElementById('selectBtn');
  const selectedFolderDiv = document.getElementById('selectedFolder');
  let selectedDirHandle = null;

  selectBtn.addEventListener('click', async () => {
    try {
      // Request directory handle
      selectedDirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });

      if (selectedDirHandle) {
        selectedFolderDiv.textContent = `Seleccionado: ${selectedDirHandle.name}`;
        generateBtn.disabled = false;
        generateBtn.style.backgroundColor = '#3498db';
        generateBtn.style.cursor = 'pointer';
        statusDiv.style.display = 'none';
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error(error);
        statusDiv.textContent = `Error al seleccionar: ${error.message}`;
        statusDiv.className = 'error';
        statusDiv.style.display = 'block';
      }
    }
  });

  generateBtn.addEventListener('click', async () => {
    if (!selectedDirHandle) return;

    try {
      // Reset status
      statusDiv.style.display = 'none';
      statusDiv.className = '';

      let createdCount = 0;

      // Create folders
      for (const folderName of foldersToCreate) {
        await selectedDirHandle.getDirectoryHandle(folderName, { create: true });
        createdCount++;
      }

      // Show success message
      statusDiv.textContent = `¡Éxito! Se han creado ${createdCount} carpetas en "${selectedDirHandle.name}".`;
      statusDiv.className = 'success';
      statusDiv.style.display = 'block';

    } catch (error) {
      console.error(error);
      // Show error message
      statusDiv.textContent = `Error: ${error.message}`;
      statusDiv.className = 'error';
      statusDiv.style.display = 'block';
    }
  });
});
