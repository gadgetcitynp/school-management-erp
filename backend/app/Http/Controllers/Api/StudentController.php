<?php

namespace App\\Http\\Controllers\\Api;

use App\\Http\\Controllers\\Controller;
use App\\Models\\Student;
use Illuminate\\Http\\JsonResponse;
use Illuminate\\Http\\Request;
use Illuminate\\Validation\\Rule;

class StudentController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Student::query()->where('school_id', $request->user()->school_id);

        if ($search = $request->string('search')->toString()) {
            $query->where(function ($builder) use ($search) {
                $builder->where('first_name', 'like', "%{$search}%")
                    ->orWhere('last_name', 'like', "%{$search}%")
                    ->orWhere('admission_no', 'like', "%{$search}%")
                    ->orWhere('guardian_phone', 'like', "%{$search}%");
            });
        }

        return response()->json($query->orderBy('first_name')->paginate(20));
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'admission_no' => ['required', 'string', 'max:50', Rule::unique('students')->where('school_id', $request->user()->school_id)],
            'first_name' => ['required', 'string', 'max:100'],
            'last_name' => ['nullable', 'string', 'max:100'],
            'date_of_birth' => ['nullable', 'date'],
            'gender' => ['nullable', Rule::in(['male', 'female', 'other'])],
            'class_name' => ['required', 'string', 'max:50'],
            'section' => ['nullable', 'string', 'max:30'],
            'roll_number' => ['nullable', 'integer', 'min:1'],
            'guardian_name' => ['nullable', 'string', 'max:150'],
            'guardian_phone' => ['nullable', 'string', 'max:30'],
            'address' => ['nullable', 'string', 'max:1000'],
            'status' => ['nullable', Rule::in(['active', 'inactive', 'graduated', 'transferred'])],
        ]);

        $student = Student::create([
            ...$data,
            'school_id' => $request->user()->school_id,
            'status' => $data['status'] ?? 'active',
        ]);

        return response()->json(['message' => 'Student created', 'student' => $student], 201);
    }

    public function show(Request $request, Student $student): JsonResponse
    {
        abort_unless($student->school_id === $request->user()->school_id, 404);

        return response()->json(['student' => $student]);
    }

    public function update(Request $request, Student $student): JsonResponse
    {
        abort_unless($student->school_id === $request->user()->school_id, 404);

        $data = $request->validate([
            'first_name' => ['sometimes', 'required', 'string', 'max:100'],
            'last_name' => ['nullable', 'string', 'max:100'],
            'date_of_birth' => ['nullable', 'date'],
            'gender' => ['nullable', Rule::in(['male', 'female', 'other'])],
            'class_name' => ['sometimes', 'required', 'string', 'max:50'],
            'section' => ['nullable', 'string', 'max:30'],
            'roll_number' => ['nullable', 'integer', 'min:1'],
            'guardian_name' => ['nullable', 'string', 'max:150'],
            'guardian_phone' => ['nullable', 'string', 'max:30'],
            'address' => ['nullable', 'string', 'max:1000'],
            'status' => ['nullable', Rule::in(['active', 'inactive', 'graduated', 'transferred'])],
        ]);

        $student->update($data);

        return response()->json(['message' => 'Student updated', 'student' => $student->fresh()]);
    }

    public function destroy(Request $request, Student $student): JsonResponse
    {
        abort_unless($student->school_id === $request->user()->school_id, 404);
        $student->delete();

        return response()->json(['message' => 'Student deleted']);
    }
}
