import re

def validate_email_format(email: str) -> bool:
    pattern = r'^[\w\.-]+@[\w\.-]+\.\w{2,}$'
    return bool(re.match(pattern, email))

def is_blank(value) -> bool:
    if value is None:
        return True
    if not isinstance(value, str):
        return False
    return value.strip() == ''

def validate_register_data(data: dict) -> list:
    errors = []

    required_fields = {
        'username': 'Username',
        'password': 'Password',
        'email':    'Email',
        'nama':     'Nama lengkap',
    }

    for field_key, field_label in required_fields.items():
        if is_blank(data.get(field_key)):
            errors.append(f'{field_label} wajib diisi')

    # Cek Email
    email = data.get('email', '')
    if email and not validate_email_format(email):
        errors.append('Format email tidak valid. Contoh: nama@domain.com')

    # Cek Panjang Username
    username = data.get('username', '')
    if username and len(username) > 50:
        errors.append('Username maksimal 50 karakter.')

    # Cek karakter
    if username and not re.match(r'^[\w\-]+$', username):
        errors.append('Username hanya boleh berisi huruf, angka, underscore (_), dan strip (-).')

    # Cek Panjang password minimum
    password = data.get('password', '')
    if password and len(password) < 6:
        errors.append('Password minimal 6 karakter.')

    if password and len(password) > 255:
        errors.append('Password terlalu panjang.')

    # Cek Panjang Nama
    nama = data.get('nama', '')
    if nama and len(nama) > 100:
        errors.append('Nama lengkap maksimal 100 karakter.')

    return errors

def validate_login_data(data: dict) -> list:
    errors = []

    if is_blank(data.get('username')):
        errors.append('Username wajib diisi.')

    if is_blank(data.get('password')):
        errors.append('Password wajib diisi.')

    return errors

def validate_update_data(data: dict) -> list:
    errors = []

    allowed_fields = {'username', 'email', 'nama', 'password'}
    sent_fields = set(data.keys()) & allowed_fields

    if not sent_fields:
        errors.append('Minimal satu field harus dikirim untuk diupdate (username, email, nama, atau password).')
        return errors 

    if 'email' in data:
        email = data['email']
        if is_blank(email):
            errors.append('Email tidak boleh dikosongkan.')
        elif not validate_email_format(email):
            errors.append('Format email tidak valid.')

    if 'username' in data:
        username = data['username']
        if is_blank(username):
            errors.append('Username tidak boleh dikosongkan.')
        elif len(username) > 50:
            errors.append('Username maksimal 50 karakter.')
        elif not re.match(r'^[\w\-]+$', username):
            errors.append('Username hanya boleh berisi huruf, angka, underscore (_), dan strip (-).')

    if 'nama' in data:
        nama = data['nama']
        if is_blank(nama):
            errors.append('Nama lengkap tidak boleh dikosongkan.')
        elif len(nama) > 100:
            errors.append('Nama lengkap maksimal 100 karakter.')

    if 'password' in data:
        password = data['password']

        if not is_blank(password) and len(password) < 6:
            errors.append('Password baru minimal 6 karakter.')

    return errors