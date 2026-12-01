// Member 5 - Delete feature
async function deleteStudent(id) {
  if (!confirm("Delete this student?")) return;

  const result = await apiRequest("delete.php", "DELETE", { id });
  if (!result.success) {
    alert(result.message || "Delete failed");
    return;
  }
  renderTable();
}
