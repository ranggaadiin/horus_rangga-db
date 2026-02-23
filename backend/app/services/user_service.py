from sqlalchemy.exc import IntegrityError
from ..models.user import User
from ..extensions import db, bcrypt

class UserService:
    @staticmethod
    def hash_password(plain_password):
        return bcrypt.generate_password_hash(plain_password).decode('utf-8')
    
    @staticmethod
    def verify_password(hashed_password, plain_password):
        return bcrypt.check_password_hash(hashed_password, plain_password)
    
    # GET
    @staticmethod
    def get_all_users() -> list:
        return User.query.order_by(User.id.asc()).all()
    
    @staticmethod
    def get_user_by_id(user_id: int):
        return db.session.get(User, user_id)

    @staticmethod
    def get_user_by_username(username: str):
        return User.query.filter_by(username=username).first()

    # CREATE
    @staticmethod
    def create_user(data: dict):
        hashed_pw = UserService.hash_password(data['password'])

        new_user = User(
            username=data['username'],
            password=hashed_pw,
            email=data['email'],
            nama=data['nama'],
        )

        db.session.add(new_user)
        db.session.commit()

        return new_user
    
    @staticmethod
    def update_user(user_id: int, data: dict):
        user = UserService.get_user_by_id(user_id)

        if not user:
            return None  

        if 'username' in data and data['username']:
            user.username = data['username'].strip()

        if 'email' in data and data['email']:
            user.email = data['email'].strip()

        if 'nama' in data and data['nama']:
            user.nama = data['nama'].strip()

        if 'password' in data and data['password']:
            user.password = UserService.hash_password(data['password'])

        db.session.commit()

        return user


    @staticmethod
    def delete_user(user_id: int) -> bool:
        user = UserService.get_user_by_id(user_id)

        if not user:
            return False  

        db.session.delete(user)  
        db.session.commit()      

        return True
