"""add url and applied_at to applications

Revision ID: 8a41c7d2e9b3
Revises: 623296c164bf
Create Date: 2026-12-07 12:00:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '8a41c7d2e9b3'
down_revision: Union[str, Sequence[str], None] = '623296c164bf'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.add_column('applications', sa.Column('url', sa.String(length=2000), nullable=True))
    op.add_column('applications', sa.Column('applied_at', sa.Date(), nullable=True))


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_column('applications', 'applied_at')
    op.drop_column('applications', 'url')
