const { pool } = require('../config/db');
const {
  parsePositiveId,
  validateStudentPayload,
} = require('../utils/validation');

/**
 * Checks whether student_id or email already exists in the students table.
 * Optionally excludes a specific database ID (used during updates).
 */
async function findDuplicateStudent(studentId, email, excludeId = null) {
  let sql =
    'SELECT id, student_id, email FROM students WHERE (LOWER(student_id) = LOWER($1) OR LOWER(email) = LOWER($2))';
  const params = [studentId, email];

  if (excludeId !== null) {
    sql += ' AND id <> $3';
    params.push(excludeId);
  }

  const { rows } = await pool.query(sql, params);
  if (rows.length === 0) return null;

  const conflict = rows[0];
  if (conflict.student_id.toLowerCase() === studentId.toLowerCase()) {
    return 'Student ID already exists';
  }
  return 'Email address already exists';
}

/**
 * POST /api/students
 * Register a new student record in PostgreSQL.
 */
async function registerStudent(req, res, next) {
  try {
    const validation = validateStudentPayload(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
      });
    }

    const {
      student_id,
      full_name,
      email,
      phone,
      department,
      year,
      date_of_birth,
      gender,
      address,
    } = validation.data;

    const duplicateMessage = await findDuplicateStudent(student_id, email);
    if (duplicateMessage) {
      return res.status(409).json({
        success: false,
        message: duplicateMessage,
      });
    }

    const insertSql = `
      INSERT INTO students (
        student_id,
        full_name,
        email,
        phone,
        department,
        year,
        date_of_birth,
        gender,
        address
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `;

    const { rows } = await pool.query(insertSql, [
      student_id,
      full_name,
      email,
      phone,
      department,
      year,
      date_of_birth,
      gender,
      address,
    ]);

    return res.status(201).json({
      success: true,
      message: 'Student registered successfully',
      data: rows[0],
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * GET /api/students
 * Retrieve all registered students from PostgreSQL.
 */
async function getAllStudents(req, res, next) {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM students ORDER BY id DESC'
    );

    if (rows.length === 0) {
      return res.status(200).json({
        success: true,
        message: 'No students found',
        count: 0,
        data: [],
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Students retrieved successfully',
      count: rows.length,
      data: rows,
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * GET /api/students/:id
 * Retrieve a single student record by database ID.
 */
async function getStudentById(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID. ID must be a positive integer.',
      });
    }

    const { rows } = await pool.query(
      'SELECT * FROM students WHERE id = $1',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Student retrieved successfully',
      data: rows[0],
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * PUT /api/students/:id
 * Update an existing student record by database ID.
 */
async function updateStudent(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID. ID must be a positive integer.',
      });
    }

    const existingResult = await pool.query(
      'SELECT id FROM students WHERE id = $1',
      [id]
    );
    if (existingResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    const validation = validateStudentPayload(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors,
      });
    }

    const {
      student_id,
      full_name,
      email,
      phone,
      department,
      year,
      date_of_birth,
      gender,
      address,
    } = validation.data;

    const duplicateMessage = await findDuplicateStudent(student_id, email, id);
    if (duplicateMessage) {
      return res.status(409).json({
        success: false,
        message: duplicateMessage,
      });
    }

    const updateSql = `
      UPDATE students
      SET
        student_id = $1,
        full_name = $2,
        email = $3,
        phone = $4,
        department = $5,
        year = $6,
        date_of_birth = $7,
        gender = $8,
        address = $9
      WHERE id = $10
      RETURNING *
    `;

    const { rows } = await pool.query(updateSql, [
      student_id,
      full_name,
      email,
      phone,
      department,
      year,
      date_of_birth,
      gender,
      address,
      id,
    ]);

    return res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: rows[0],
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * DELETE /api/students/:id
 * Delete a student record by database ID.
 */
async function deleteStudent(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID. ID must be a positive integer.',
      });
    }

    const { rows } = await pool.query(
      'DELETE FROM students WHERE id = $1 RETURNING id',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  registerStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
