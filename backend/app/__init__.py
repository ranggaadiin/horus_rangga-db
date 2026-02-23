from flask import Flask
from .config import Config
from .extensions import db, migrate, jwt, cors, bcrypt

def create_app(config_class=Config):
    app = Flask(__name__)

    app.config.from_object(config_class)

    app.config.from_object(config_class)

    #init
    db.init_app(app)

    migrate.init_app(app, db)
    jwt.init_app(app)
    bcrypt.init_app(app)
    cors.init_app(app, resources={
        r"/api/*": {"origins": "*"}
    })

    from .routes.users import users_bp
    app.register_blueprint(users_bp, url_prefix='/api')

    return app