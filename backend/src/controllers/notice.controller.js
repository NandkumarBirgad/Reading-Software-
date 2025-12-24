const Notice = require('../models/Notice');
const auditService = require('../services/audit.service');
const ApiResponse = require('../utils/response');
const logger = require('../utils/logger');
const { HTTP_STATUS, AUDIT_ACTIONS } = require('../config/constants');

class NoticeController {
  /**
   * Create notice
   */
  async createNotice(req, res, next) {
    try {
      const noticeData = {
        ...req.body,
        created_by: req.user.id
      };

      const noticeId = await Notice.create(noticeData);
      const notice = await Notice.findById(noticeId);

      // Audit log
      await auditService.logCRUD(
        req.user.id,
        req.user.role,
        AUDIT_ACTIONS.CREATE,
        'notice',
        noticeId,
        { title: notice.title },
        req.ip
      );

      logger.info(`Notice created: ${notice.title}`);

      return ApiResponse.success(
        res,
        notice,
        'Notice created successfully',
        HTTP_STATUS.CREATED
      );
    } catch (error) {
      logger.error('Create notice error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }

  /**
   * Get all notices
   */
  async getAllNotices(req, res, next) {
    try {
      const { target_audience, is_active, page, limit } = req.query;

      const filters = {};
      if (target_audience) filters.target_audience = target_audience;
      if (is_active !== undefined) filters.is_active = is_active === 'true';

      const result = await Notice.findAll(
        filters,
        parseInt(page),
        parseInt(limit)
      );

      return ApiResponse.success(res, result, 'Notices fetched successfully');
    } catch (error) {
      logger.error('Get notices error:', error);
      return ApiResponse.error(res, error.message);
    }
  }

  /**
   * Get notice by ID
   */
  async getNoticeById(req, res, next) {
    try {
      const { id } = req.params;
      const notice = await Notice.findById(id);

      if (!notice) {
        return ApiResponse.notFound(res, 'Notice not found');
      }

      return ApiResponse.success(res, notice, 'Notice fetched successfully');
    } catch (error) {
      logger.error('Get notice error:', error);
      return ApiResponse.error(res, error.message);
    }
  }

  /**
   * Update notice
   */
  async updateNotice(req, res, next) {
    try {
      const { id } = req.params;

      const success = await Notice.update(id, req.body);

      if (!success) {
        return ApiResponse.notFound(res, 'Notice not found');
      }

      const notice = await Notice.findById(id);

      // Audit log
      await auditService.logCRUD(
        req.user.id,
        req.user.role,
        AUDIT_ACTIONS.UPDATE,
        'notice',
        id,
        { updates: req.body },
        req.ip
      );

      logger.info(`Notice updated: ${id}`);

      return ApiResponse.success(res, notice, 'Notice updated successfully');
    } catch (error) {
      logger.error('Update notice error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }

  /**
   * Delete notice
   */
  async deleteNotice(req, res, next) {
    try {
      const { id } = req.params;

      const success = await Notice.delete(id);

      if (!success) {
        return ApiResponse.notFound(res, 'Notice not found');
      }

      // Audit log
      await auditService.logCRUD(
        req.user.id,
        req.user.role,
        AUDIT_ACTIONS.DELETE,
        'notice',
        id,
        {},
        req.ip
      );

      logger.info(`Notice deleted: ${id}`);

      return ApiResponse.success(res, null, 'Notice deleted successfully');
    } catch (error) {
      logger.error('Delete notice error:', error);
      return ApiResponse.error(res, error.message, 400);
    }
  }
}

module.exports = new NoticeController();