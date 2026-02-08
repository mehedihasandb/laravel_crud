<?php

namespace App\Http\Controllers\Api;

use App\Models\Man;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ManController extends Controller
{
public function index()
{
return response()->json(Man::latest()->get());
}

public function store(Request $request)
{
$data = $request->validate([
'name' => 'required|string',
'phone' => 'required|string',
'address' => 'required|string',
]);

return response()->json(
Man::create($data),
201
);
}

public function show(Man $man)
{
return response()->json($man);
}

public function update(Request $request, Man $man)
{
$data = $request->validate([
'name' => 'required|string',
'phone' => 'required|string',
'address' => 'required|string',
]);

$man->update($data);

return response()->json($man);
}

public function destroy(Man $man)
{
$man->delete();
return response()->json(['success' => true]);
}
}