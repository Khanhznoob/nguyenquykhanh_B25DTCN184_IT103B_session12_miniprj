const AGE_MAX = 60;
const GPA_MIN = 0.0;
const GPA_MAX = 10.0;
const PAGE_SIZE = 5;

let students = [
  { id: "S01", name: "Nguyen Van A",  age: 19, gpa: 8.9, status: "active"   },
  { id: "S02", name: "Tran Thi B",    age: 18, gpa: 7.5, status: "active"   },
  { id: "S03", name: "Le Van C",      age: 21, gpa: 6.2, status: "active"   },
  { id: "S04", name: "Pham Thi D",    age: 20, gpa: 0.0, status: "inactive" },
  { id: "S05", name: "Hoang Van E",   age: 22, gpa: 2.8, status: "active"   },
  { id: "S06", name: "Do Thi F",      age: 17, gpa: 9.1, status: "active"   },
  { id: "S07", name: "Bui Van G",     age: 25, gpa: 4.9, status: "inactive" },
  { id: "S08", name: "Vu Thi H",      age: 23, gpa: 8.4, status: "active"   },
  { id: "S09", name: "Dang Van I",    age: 28, gpa: 7.0, status: "active"   },
  { id: "S10", name: "Nguyen Thi K",  age: 16, gpa: 5.5, status: "active"   },
];

function findById(id) {
  return students.find(st => st.id === id) || null;
}

function idExists(id) {
  return students.some(st => st.id === id);
}

function addStudent(id, name, age, gpa, status) {
  if (idExists(id)) {
    console.log("Lỗi: ID đã tồn tại.");
    return false;
  }
  if (age < AGE_MIN || age > AGE_MAX) {
    console.log(`Lỗi: Tuổi phải từ ${AGE_MIN} đến ${AGE_MAX}.`);
    return false;
  }
  if (gpa < GPA_MIN || gpa > GPA_MAX) {
    console.log(`Lỗi: GPA phải từ ${GPA_MIN} đến ${GPA_MAX}.`);
    return false;
  }
  if (status !== "active" && status !== "inactive") {
    console.log('Lỗi: Status phải là "active" hoặc "inactive".');
    return false;
  }

  students.push({
    id: id,
    name: name.trim(),
    age: age,
    gpa: gpa,
    status: status,
    createdAt: Date.now(),
    updatedAt: null,
    deletedAt: null,
  });

  console.log(`Đã thêm: ${id} - ${name}`);
  return true;
}

function updateStudent(id, newData) {
  const st = findById(id);
  if (!st) {
    console.log("Lỗi: Không tìm thấy sinh viên.");
    return false;
  }

  if (newData.name    !== undefined) st.name   = newData.name.trim();
  if (newData.age     !== undefined) st.age    = newData.age;
  if (newData.gpa     !== undefined) st.gpa    = newData.gpa;
  if (newData.status  !== undefined) st.status = newData.status;
  st.updatedAt = Date.now();

  console.log(`Đã cập nhật: ${id}`);
  return true;
}

function deleteStudent(id) {
  const st = findById(id);
  if (!st) {
    console.log("Lỗi: Không tìm thấy sinh viên.");
    return false;
  }
  if (st.status === "inactive" && st.deletedAt !== null) {
    console.log("Sinh viên đã bị xoá trước đó rồi.");
    return false;
  }

  st.status    = "inactive";
  st.deletedAt = Date.now();
  st.updatedAt = Date.now();

  console.log(`Đã xoá mềm: ${id}`);
  return true;
}

function restoreStudent(id) {
  const st = findById(id);
  if (!st) {
    console.log("Lỗi: Không tìm thấy sinh viên.");
    return false;
  }
  if (st.status !== "inactive" || st.deletedAt === null) {
    console.log("Chỉ khôi phục được sinh viên đã bị xoá mềm.");
    return false;
  }

  st.status    = "active";
  st.deletedAt = null;
  st.updatedAt = Date.now();

  console.log(`Đã khôi phục: ${id}`);
  return true;
}

function viewStudents(keyword = "", status = "all", sortOrder = "desc", page = 1) {
  let result = [...students];

  if (keyword) {
    result = result.filter(st => st.name.toLowerCase().includes(keyword.toLowerCase()));
  }

  if (status !== "all") {
    result = result.filter(st => st.status === status);
  }

  result.sort((a, b) => sortOrder === "asc" ? a.gpa - b.gpa : b.gpa - a.gpa);

  const totalPages = Math.max(1, Math.ceil(result.length / PAGE_SIZE));
  const safePage   = Math.min(Math.max(1, page), totalPages);
  const start      = (safePage - 1) * PAGE_SIZE;
  const pageData   = result.slice(start, start + PAGE_SIZE);

  console.log(`\n--- Trang ${safePage}/${totalPages} | Tổng: ${result.length} sinh viên ---`);
  console.table(pageData.map(st => ({
    ID: st.id, Tên: st.name, Tuổi: st.age, GPA: st.gpa, Status: st.status
  })));

  return { data: pageData, totalPages, currentPage: safePage };
}

function classifyGpa(gpa) {
  if (gpa >= 8.5) return "Xuất sắc";
  if (gpa >= 7.0) return "Khá - Giỏi";
  if (gpa >= 5.0) return "Trung bình";
  return "Yếu";
}

function showAnalytics() {
  if (students.length === 0) {
    console.log("Không có dữ liệu.");
    return;
  }

  const total    = students.length;
  const active   = students.filter(st => st.status === "active").length;
  const inactive = total - active;

  const avgGpa = students.reduce((sum, st) => sum + st.gpa, 0) / total;

  const top5Gpa      = [...students].sort((a, b) => b.gpa - a.gpa).slice(0, 5);
  const top5Youngest = [...students].sort((a, b) => a.age - b.age).slice(0, 5);
  const atRisk       = students.filter(st => st.gpa < 3.0);

  const distribution = {};
  for (const st of students) {
    const label = classifyGpa(st.gpa);
    distribution[label] = (distribution[label] || 0) + 1;
  }

  console.log("\n=== THỐNG KÊ ===");
  console.log(`Tổng: ${total} | Active: ${active} | Inactive: ${inactive}`);
  console.log(`GPA trung bình: ${avgGpa.toFixed(2)}`);
  console.log("Top 5 GPA cao nhất:");
  console.table(top5Gpa.map(st => ({ ID: st.id, Tên: st.name, GPA: st.gpa })));
  console.log("Top 5 trẻ nhất:");
  console.table(top5Youngest.map(st => ({ ID: st.id, Tên: st.name, Tuổi: st.age })));
  console.log("Sinh viên nguy cơ (GPA < 3.0):");
  console.table(atRisk.map(st => ({ ID: st.id, Tên: st.name, GPA: st.gpa })));
  console.log("Phân loại học lực:", distribution);
}

viewStudents();                           
addStudent("S11", "Ly Van L", 20, 7.8, "active");  
updateStudent("S01", { gpa: 9.5 });      
deleteStudent("S03");                     
restoreStudent("S04");                   
viewStudents("nguyen", "active", "desc"); 
showAnalytics();                          