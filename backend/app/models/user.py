from ..extensions import db
from datetime import datetime, timezone

class User(db.Model):
    __tablename__ = 'users'

    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    username = db.Column(db.String(50), nullable=False, unique=True)
    password = db.Column(db.String(255), nullable=False)
    email = db.Column(db.String(100), nullable=False, unique=True)
    nama = db.Column(db.String(100), nullable=False)

    created_at = db.Column(db.TIMESTAMP, default=lambda: datetime.now(timezone.utc))

    def to_dict(self, include_password=False):
        data = {
            'id':         self.id,
            'username':   self.username,
            'email':      self.email,
            'nama':       self.nama,
            'created_at': self.created_at.isoformat() if self.created_at else None,
        }

        if include_password:
            data['password'] = self.password

        return data

    def __repr__(self):
        return f'<User id={self.id} username={self.username}>'