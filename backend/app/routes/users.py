from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from sqlalchemy.exc import IntegrityError

from ..services.user_service import UserService
from ..utils.validators import validate_register_data, validate_login_data, validate_update_data

users_bp = Blueprint('users', __name__)

# /api/users/register

@users_bp.route('/users/register', methods=['POST'])
def register():
    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            'message': 'Request body tidak valid. Pastikan Content-Type: application/json'
        }), 400
    
    errors = validate_register_data(data)
    if errors:
        return jsonify({
            'message': 'Validasi gagal.',
            'errors': errors
        }), 422
    
    try:
        user = UserService.create_user(data)
        token = create_access_token(identity=str(user.id))

        return jsonify({'message': 'Registrasi berhasil',
            'token': token,
            'user': user.to_dict()    
        }), 201
    
    except IntegrityError:
        from ..extensions import db
        db.session.rollback()

        return jsonify({
            'message': 'Username atau email sudah digunakan. Coba yang lain.'
        }), 409
    
# POST /api/users/login
@users_bp.route('/users/login', methods=['POST'])
def login():
    data = request.get_json(silent=True)
    if not data:
        return jsonify({'message': 'Request body tidak valid'})
    
    errors = validate_login_data(data)
    if errors:
        return jsonify({'message': 'Validasi gagal.', 'errors': errors})
    
    user = UserService.get_user_by_username(data['username'])
    if not user or not UserService.verify_password(user.password, data['password']):
        return jsonify({
            'message': 'username atau password salah'
        }), 401
    
    token = create_access_token(identity=str(user.id))

    return jsonify({
        'message': 'Login berhasil',
        'token': token,
        'user': user.to_dict()
    }), 200
    
@users_bp.route('/users', methods=['GET'])
@jwt_required()
def get_users():
    users = UserService.get_all_users()

    return jsonify([user.to_dict() for user in users]), 200

@users_bp.route('/users/<int:user_id>', methods=['PUT'])
@jwt_required()
def update_user(user_id):
    data = request.get_json(silent=True)

    if not data:
        return jsonify({'message': 'Request body tidak valid.'}), 400

    errors = validate_update_data(data)
    if errors:
        return jsonify({'message': 'Validasi gagal.', 'errors': errors}), 422

    try:
        updated_user = UserService.update_user(user_id, data)
        if updated_user is None:
            return jsonify({'message': f'User dengan ID {user_id} tidak ditemukan.'}), 404
        return jsonify({'message': 'Data user berhasil diperbarui'}), 200
    except IntegrityError:
        from ..extensions import db
        db.session.rollback()
        return jsonify({'message': 'Username atau email sudah digunakan oleh user lain.'}), 409


@users_bp.route('/users/<int:user_id>', methods=['DELETE'])
@jwt_required()
def delete_user(user_id):
    success = UserService.delete_user(user_id)

    if not success:
        return jsonify({'message': f'User dengan ID {user_id} tidak ditemukan.'}), 404

    return jsonify({'message': 'User berhasil dihapus'}), 200