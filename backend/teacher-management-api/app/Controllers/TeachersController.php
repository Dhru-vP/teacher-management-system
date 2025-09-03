<?php

namespace App\Controllers;

use App\Models\TeacherModel;

class TeachersController extends BaseController
{
    public function index()
    {
        $model = new TeacherModel();

        $teachers = $model->select('teachers.id, teachers.user_id, teachers.university_name, teachers.gender, teachers.year_joined, auth_user.first_name, auth_user.last_name, auth_user.email')
            ->join('auth_user', 'auth_user.id = teachers.user_id')
            ->orderBy('teachers.id', 'DESC')
            ->findAll(1000);

        return $this->response->setJSON(['data' => $teachers]);
    }
}